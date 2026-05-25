# TramFast - Guia de Despliegue

## Descripcion del Proyecto

TramFast es una plataforma interactiva de tramites digitales que funciona como un archivo HTML independiente. No requiere servidor, base de datos ni dependencias externas para funcionar. Todo se ejecuta en el navegador del cliente.

### Caracteristicas principales:
- **127 servicios pre-cargados** en 11 categorias
- **Registro e inicio de sesion** de usuarios (simulado con localStorage)
- **Catalogo interactivo** con busqueda y filtros por categoria
- **Detalle de servicio** con campos requeridos por cada tramite
- **Sistema de pedidos** con seguimiento de estado (pendiente, procesando, completado)
- **Monedero/Billetera** con datos bancarios reales para recargas:
  - Banco: SANTANDER
  - CLABE: 0146 1014 0229 4278 94
  - Titular: EVANGELINA GARCIA
  - Concepto: PANELTRAMITES
  - Monto minimo de recarga: $250.00 MXN
- **Panel de Administracion** para agregar, editar y eliminar servicios
- **Montos de recarga**: $250, $500, $1,000, $2,000, $5,000 MXN
- **Diseño responsive** (escritorio, tablet, movil)
- **Tema claro profesional** con branding TramFast

---

## Archivos Incluidos

| Archivo | Descripcion |
|---------|-------------|
| `tramfast.html` | Aplicacion completa (archivo unico, sin dependencias) |
| `DEPLOY.md` | Esta guia de despliegue |

---

## Opcion 1: Despliegue Local (Archivo Directo)

La forma mas simple:

1. Descarga el archivo `tramfast.html`
2. Abrelo directamente en cualquier navegador (Chrome, Firefox, Edge, Safari)
3. Listo, la aplicacion funciona al 100%

No necesitas servidor web, Node.js, ni nada adicional.

---

## Opcion 2: Hosting Estatico (Nginx / Apache)

### Nginx

```bash
# Copia el archivo al directorio web
sudo cp tramfast.html /var/www/html/tramfast.html

# O en un subdirectorio
sudo mkdir -p /var/www/html/tramfast
sudo cp tramfast.html /var/www/html/tramfast/index.html
```

Configuracion Nginx minima (`/etc/nginx/sites-available/tramfast`):

```nginx
server {
    listen 80;
    server_name tudominio.com;

    root /var/www/html/tramfast;
    index tramfast.html;

    location / {
        try_files $uri $uri/ /tramfast.html;
    }

    # Cache del navegador (7 dias)
    location ~* \.(html|css|js|png|jpg|svg|ico)$ {
        expires 7d;
        add_header Cache-Control "public, immutable";
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/tramfast /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Apache

```bash
sudo cp tramfast.html /var/www/html/tramfast.html
```

---

## Opcion 3: Hosting con HTTPS (Let's Encrypt)

Recomendado para produccion:

```bash
# Instalar certbot
sudo apt install certbot python3-certbot-nginx

# Generar certificado
sudo certbot --nginx -d tudominio.com

# Renovacion automatica
sudo crontab -e
# Agregar: 0 3 * * * certbot renew --quiet
```

---

## Opcion 4: Netlify / Vercel / GitHub Pages (Gratis)

### Netlify
1. Ve a [netlify.com](https://netlify.com) e inicia sesion
2. Arrastra la carpeta contenedora de `tramfast.html` al panel de deploy
3. Listo, obtienes una URL publica automaticamente

### Vercel
```bash
npm i -g vercel
vercel --prod
```

### GitHub Pages
1. Crea un repositorio en GitHub
2. Sube `tramfast.html`
3. Ve a Settings > Pages > Source: main branch
4. Tu sitio estara en `https://tusuario.github.io/repo/tramfast.html`

---

## Opcion 5: Docker

```dockerfile
FROM nginx:alpine
COPY tramfast.html /usr/share/nginx/html/tramfast.html
EXPOSE 80
```

```bash
docker build -t tramfast .
docker run -d -p 8080:80 tramfast
# Accede en http://localhost:8080/tramfast.html
```

Con docker-compose:
```yaml
version: '3'
services:
  tramfast:
    image: nginx:alpine
    volumes:
      - ./tramfast.html:/usr/share/nginx/html/tramfast.html
    ports:
      - "8080:80"
```

---

## Configuracion de Datos Bancarios

Los datos bancarios estan integrados directamente en el HTML en la seccion del monedero:

- **Banco:** SANTANDER
- **CLABE:** 0146 1014 0229 4278 94
- **Titular:** EVANGELINA GARCIA
- **Concepto:** PANELTRAMITES
- **Monto minimo:** $250.00 MXN

Para cambiar estos datos, busca la seccion `Recargar Saldo` en el archivo HTML y modifica los campos correspondientes.

---

## Categorias de Servicios (11)

1. Actas y Certificaciones
2. Tramites Fiscales
3. Identificacion Personal
4. Vehiculos
5. Migracion y Visas
6. Comercio y Empresas
7. Seguro Social
8. Registros Publicos
9. Profesiones y Licencias
10. Tramites Judiciales
11. Consultas y Verificaciones

---

## Panel de Administracion

El panel de admin es accesible desde el menu de usuario (icono de engranaje) una vez iniciada sesion:

- **Agregar servicio**: Click en "Nuevo Servicio", llena el formulario
- **Editar servicio**: Click en el icono de lapiz en cualquier servicio
- **Eliminar servicio**: Click en el icono de basura (solo servicios agregados por el admin)

Los servicios personalizados se guardan en localStorage del navegador.

---

## Cuenta Demo

- **Email:** demo@tramfast.io
- **Password:** demo123
- **Saldo inicial:** $500 MXN

---

## Notas Tecnicas

- **Persistencia:** Todos los datos (usuarios, pedidos, saldo, servicios personalizados) se guardan en `localStorage` del navegador
- **Compatibilidad:** Chrome 80+, Firefox 78+, Safari 14+, Edge 80+
- **Tamanio:** ~60 KB (archivo unico)
- **Sin dependencias:** No requiere jQuery, React, ni frameworks externos
- **Responsive:** Adaptado para movil, tablet y escritorio
