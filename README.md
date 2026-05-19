# NEXUM - Plataforma de Tramites Digitales

Sistema completo de tramites digitales con monedero electronico, panel de administracion, 97 servicios preconfigurados y recarga de saldo por transferencia bancaria.

---

## Requisitos

| Requisito | Version Minima |
|-----------|---------------|
| Node.js   | 18.x          |
| Bun (opcional) | 1.0+     |
| npm / yarn / bun | Cualquiera |

**Sistema Operativo:** Linux, macOS o Windows con WSL2

**RAM:** Minimo 512MB, recomendado 1GB+

---

## Instalacion Rapida

```bash
# 1. Descomprimir el proyecto
unzip nexum.zip
cd nexum

# 2. Instalar dependencias
npm install
# o con bun: bun install

# 3. Crear archivo de configuracion
cp .env.example .env

# 4. Configurar base de datos (editar .env si necesitas cambiar la ruta)
# El valor por defecto es: DATABASE_URL=file:./db/custom.db

# 5. Generar cliente de Prisma
npx prisma generate

# 6. Inicializar base de datos
npx prisma db push

# 7. Sembrar datos (97 servicios + admin)
npx prisma db seed

# 8. Construir para produccion
npm run build

# 9. Iniciar servidor
npm run start
```

El servidor se levantara en **http://localhost:3000**

---

## Variables de Entorno (.env)

Crear el archivo `.env` en la raiz del proyecto con el siguiente contenido:

```env
# Base de datos SQLite
DATABASE_URL=file:./db/custom.db

# Clave secreta para JWT (cambiar por una cadena aleatoria segura)
JWT_SECRET=nexum_super_secret_key_cambiar_esto

# URL del sitio (para produccion)
NEXT_PUBLIC_SITE_URL=https://tudominio.com
```

### Generar JWT_SECRET seguro:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Credenciales de Administrador

| Campo    | Valor              |
|----------|-------------------|
| Email    | admin@nexum.io    |
| Password | admin123          |

**IMPORTANTE:** Cambia la contrasena del administrador inmediatamente despues del primer acceso.

---

## Configuracion de Recarga (Transferencia Bancaria)

Los datos bancarios ya estan configurados por defecto:

| Campo     | Valor                        |
|-----------|-----------------------------|
| Banco     | SANTANDER                   |
| CLABE     | 0146 1014 0229 4278 94      |
| Titular   | EVANGELINA GARCIA           |
| Concepto  | PANELTRAMITES               |
| Monto Minimo | $250.00 MXN             |

Estos datos se pueden modificar desde el Panel de Administracion > Configuracion.

---

## Estructura del Proyecto

```
nexum/
├── prisma/
│   ├── schema.prisma      # Esquema de base de datos
│   ├── seed.ts            # Datos iniciales (97 servicios + config)
│   └── dev.db             # Base de datos de desarrollo
├── src/
│   ├── app/
│   │   ├── layout.tsx     # Layout principal
│   │   ├── page.tsx       # Aplicacion frontend completa (SPA)
│   │   ├── globals.css    # Estilos globales (tema oscuro)
│   │   └── api/
│   │       ├── auth/
│   │       │   ├── login/route.ts       # Inicio de sesion
│   │       │   ├── register/route.ts    # Registro de usuarios
│   │       │   └── me/route.ts          # Datos del usuario actual
│   │       ├── services/
│   │       │   ├── route.ts             # Listar servicios
│   │       │   └── [id]/route.ts        # Detalle de servicio
│   │       ├── categories/route.ts      # Listar categorias
│   │       ├── orders/
│   │       │   ├── route.ts             # Crear/listar pedidos
│   │       │   └── [id]/route.ts        # Detalle de pedido
│   │       ├── payments/
│   │       │   ├── route.ts             # Crear/listar pagos
│   │       │   └── [id]/verify/route.ts # Verificar pago (admin)
│   │       ├── wallet/
│   │       │   ├── balance/route.ts     # Saldo del usuario
│   │       │   └── transactions/route.ts # Historial de movimientos
│   │       ├── config/route.ts          # Configuracion del sitio
│   │       └── admin/
│   │           ├── services/route.ts    # Gestion de servicios (admin)
│   │           ├── apis/route.ts        # Gestion de APIs (admin)
│   │           ├── users/route.ts       # Gestion de usuarios (admin)
│   │           ├── orders/route.ts      # Gestion de pedidos (admin)
│   │           └── payments/route.ts    # Gestion de pagos (admin)
│   │           └── users/[id]/route.ts  # Detalle usuario (admin)
│   │           └── services/[id]/route.ts # Detalle servicio (admin)
│   │           └── apis/[id]/route.ts   # Detalle API (admin)
│   └── lib/
│       ├── db.ts             # Conexion a base de datos (Prisma)
│       ├── auth.ts           # Autenticacion JWT
│       └── utils.ts          # Utilidades generales
├── public/
│   ├── logo.svg              # Logo de Nexum
│   └── favicon.ico           # Favicon
├── db/
│   └── custom.db             # Base de datos SQLite
├── .env                      # Variables de entorno (crear)
├── .env.example              # Ejemplo de variables de entorno
├── next.config.ts            # Configuracion de Next.js
├── tailwind.config.ts        # Configuracion de Tailwind CSS
├── tsconfig.json             # Configuracion de TypeScript
└── package.json              # Dependencias y scripts
```

---

## Servicios Incluidos (97 en total)

| Categoria                     | Cantidad |
|-------------------------------|----------|
| Actas y Certificados          | 18       |
| Tramites Fiscales             | 10       |
| IMSS e Infonavit              | 30       |
| Buro y Credito                | 9        |
| Permisos de Conducir          | 9        |
| Licencias y Software          | 7        |
| Streaming e IPTV              | 16       |
| Identidad y CURP              | 1        |

---

## Modo Desarrollo

Para desarrollo local con recarga en caliente:

```bash
npm run dev
# o con bun: bun run dev
```

El servidor de desarrollo estara en **http://localhost:3000**

---

## Despliegue en Produccion

### Opcion 1: Servidor Dedicado / VPS (Recomendado)

```bash
# 1. Clonar/copiar el proyecto al servidor
scp -r nexum/ usuario@tuservidor:/home/usuario/nexum/

# 2. SSH al servidor
ssh usuario@tuservidor

# 3. Instalar dependencias
cd /home/usuario/nexum
npm install

# 4. Configurar variables de entorno
cp .env.example .env
nano .env  # Editar con tus valores

# 5. Generar Prisma
npx prisma generate

# 6. Crear estructura de base de datos
npx prisma db push

# 7. Sembrar datos iniciales
npx prisma db seed

# 8. Construir aplicacion
npm run build

# 9. Iniciar con PM2 (para que corra 24/7)
npm install -g pm2
pm2 start npm --name "nexum" -- start
pm2 save
pm2 startup
```

### Opcion 2: con Systemd (sin PM2)

Crear el archivo `/etc/systemd/system/nexum.service`:

```ini
[Unit]
Description=Nexum - Plataforma de Tramites Digitales
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/home/usuario/nexum
ExecStart=/usr/bin/node /home/usuario/nexum/.next/standalone/server.js
Restart=always
RestartSec=5
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable nexum
sudo systemctl start nexum
sudo systemctl status nexum
```

### Opcion 3: Docker

Crear `Dockerfile` en la raiz:

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/db ./db
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
EXPOSE 3000
ENV NODE_ENV=production
ENV PORT=3000
CMD ["node", "server.js"]
```

```bash
docker build -t nexum .
docker run -d -p 3000:3000 --name nexum --restart always nexum
```

---

## Configurar Dominio con HTTPS (Nginx + Let's Encrypt)

### 1. Instalar Nginx

```bash
sudo apt update
sudo apt install nginx certbot python3-certbot-nginx -y
```

### 2. Crear configuracion de Nginx

Crear `/etc/nginx/sites-available/nexum`:

```nginx
server {
    listen 80;
    server_name tudominio.com www.tudominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/nexum /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 3. Certificado SSL (HTTPS)

```bash
sudo certbot --nginx -d tudominio.com -d www.tudominio.com
```

El certificado se renovara automaticamente.

---

## Funcionalidades

### Panel de Usuario
- Registro e inicio de sesion
- Catalogo de 97 servicios con busqueda y filtros
- Monedero digital con saldo
- Recarga de saldo por transferencia bancaria
- Subida de comprobante de pago
- Historial de pedidos y movimientos
- Seguimiento de pedidos en tiempo real

### Panel de Administracion
- Gestion de servicios (precios, activar/desactivar)
- Gestion de usuarios (saldo, roles)
- Verificacion de pagos (aprobar/rechazar)
- Gestion de APIs externas (configurar endpoints)
- Configuracion del sitio (datos bancarios, contacto)
- Dashboard con estadisticas

### Sistema de Recarga
- Monto minimo: $250.00 MXN
- Metodo: Transferencia bancaria
- El usuario sube comprobante de pago
- El administrador verifica y aprueba el pago
- El saldo se acredita automaticamente al aprobar

---

## Comandos Utiles

| Comando                | Descripcion                           |
|------------------------|---------------------------------------|
| `npm run dev`          | Servidor de desarrollo (puerto 3000)  |
| `npm run build`        | Construir para produccion             |
| `npm run start`        | Iniciar en produccion                 |
| `npx prisma generate`  | Generar cliente de base de datos      |
| `npx prisma db push`   | Crear/actualizar tablas               |
| `npx prisma db seed`   | Sembrar datos iniciales               |
| `npx prisma studio`    | Visualizador de base de datos (GUI)   |

---

## Resolucion de Problemas

### Error: "Cannot find module '@/lib/db'"
```bash
npx prisma generate
```

### Error: "Database is locked"
Solo hay un proceso usando la base de datos SQLite. Asegurate de no tener `npm run dev` y `npm run start` al mismo tiempo.

### Error: puerto 3000 en uso
```bash
# Cambiar el puerto en el script de inicio
PORT=3001 npm run start
# o matar el proceso actual
lsof -i :3000
kill -9 <PID>
```

### Reiniciar base de datos desde cero
```bash
rm db/custom.db
npx prisma db push
npx prisma db seed
```

---

## Tecnologias

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4
- **Backend:** Next.js API Routes
- **Base de datos:** SQLite con Prisma ORM
- **Autenticacion:** JWT (JSON Web Tokens)
- **Estilos:** Tema oscuro personalizado, Lucide Icons

---

## Seguridad en Produccion

1. Cambiar `JWT_SECRET` por un valor aleatorio seguro
2. Cambiar la contrasena del administrador
3. Configurar HTTPS con certificado SSL
4. No exponer el puerto 3000 directamente, usar Nginx como reverse proxy
5. Restringir acceso al panel de admin por IP si es posible
6. Hacer backups periodicos de `db/custom.db`

---

## Soporte

Para soporte tecnico contactar via WhatsApp o email configurado en el panel de administracion.
