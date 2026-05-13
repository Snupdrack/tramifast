import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(request: Request) {
  const admin = await getUserFromRequest(request);
  if (!admin || admin.role !== 'admin') return NextResponse.json({ success: false, error: 'Sin permisos' }, { status: 403 });

  const orders = await db.order.findMany({
    include: { service: { include: { category: true } }, user: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: 'desc' },
    take: 100,
  });

  return NextResponse.json({ success: true, data: orders });
}

export async function PATCH(request: Request) {
  const admin = await getUserFromRequest(request);
  if (!admin || admin.role !== 'admin') return NextResponse.json({ success: false, error: 'Sin permisos' }, { status: 403 });

  const { id, status, resultData } = await request.json();
  if (!id || !status) return NextResponse.json({ success: false, error: 'ID y status requeridos' }, { status: 400 });

  const order = await db.order.update({
    where: { id },
    data: {
      status,
      ...(resultData && { resultData: JSON.stringify(resultData) }),
    },
    include: { service: true, user: true },
  });

  // If failed, refund
  if (status === 'failed') {
    await db.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: order.userId },
        data: { balance: { increment: order.totalPrice } },
      });
      await tx.transaction.create({
        data: {
          userId: order.userId,
          type: 'refund',
          amount: order.totalPrice,
          description: `Reembolso: ${order.service.name}`,
          status: 'completed',
        },
      });
    });
  }

  return NextResponse.json({ success: true, data: order });
}
