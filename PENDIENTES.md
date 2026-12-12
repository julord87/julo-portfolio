# Pendientes

Sitio: https://julianmzg.com.ar (EN) y https://julianmzg.com.ar/es (ES)

## 1. Google Search Console

1. Entra a https://search.google.com/search-console con tu cuenta de Google.
2. Agregar propiedad. Hay dos opciones:
   - **Prefijo de URL (la mas facil):** escribi `https://julianmzg.com.ar/`.
     - En "Otros metodos de verificacion" elegi **Etiqueta HTML**.
     - Copia la etiqueta `<meta name="google-site-verification" content="...">` y pasamela: la agrego al sitio y la deployamos.
     - Cuando este publicada, volve a Search Console y toca **Verificar**.
   - **Dominio:** escribi `julianmzg.com.ar` sin `https`. Cubre todas las variantes del dominio, pero hay que verificarlo por DNS.
     - Copia el registro TXT que te da Google.
     - Agregalo donde administras el DNS del dominio. Si usas los nameservers de Vercel: Vercel > Domains > julianmzg.com.ar > DNS Records > Add, tipo `TXT`, nombre `@`, valor el que te dio Google. Si no, en el panel del proveedor de DNS.
     - Espera unos minutos y toca **Verificar**. Puede tardar hasta un par de horas.
3. Ya verificado, en el menu izquierdo anda a **Sitemaps**, escribi `sitemap.xml` y toca **Enviar**. Tiene que quedar en estado "Correcto".
4. En el menu izquierdo anda a **Inspeccion de URLs**, pega `https://julianmzg.com.ar/` y toca **Solicitar indexacion**. Repeti con `https://julianmzg.com.ar/es`.
5. A los 2 a 7 dias revisa **Paginas** (indexacion): las dos URLs tienen que figurar como indexadas.

## 2. Bing Webmaster Tools

Se hace despues de Search Console, porque importa todo desde ahi. Bing tambien alimenta a DuckDuckGo, Yahoo y ChatGPT search.

1. Entra a https://www.bing.com/webmasters con tu cuenta de Google o Microsoft.
2. Elegi **Importar desde Google Search Console**, autoriza el acceso, marca `julianmzg.com.ar` y toca **Importar**. Se trae la verificacion y el sitemap.
3. Si no queres importar, agrega el sitio a mano. Verificalo con etiqueta meta (pasamela y la agrego) o con registro CNAME en el DNS. Despues anda a **Sitemaps** > **Enviar sitemap** con `https://julianmzg.com.ar/sitemap.xml`.
4. Opcional: en **Inspeccion de URL**, pega cada URL y toca **Solicitar indexacion**.

## 3. LinkedIn Post Inspector

Refresca la vista previa que muestra LinkedIn cuando se comparte el link. LinkedIn la guarda en cache unos 7 dias.

1. Entra a https://www.linkedin.com/post-inspector/ logueado.
2. Pega `https://julianmzg.com.ar/` y toca **Inspect**.
3. Controla que aparezcan la imagen con tu foto, el titulo "Julian Martinez Gomez | Technical Event Director" y la descripcion.
4. Repeti con `https://julianmzg.com.ar/es`. Tiene que mostrar el titulo en espanol.
5. En tu perfil de LinkedIn, en Informacion de contacto > Sitio web, pone `https://julianmzg.com.ar`. Si tenes la seccion "Destacados", agrega el link ahi.
6. Hace lo mismo cada vez que cambies la imagen o los textos de la vista previa.

## 4. Activar Vercel Web Analytics

Gratis y sin cookies: muestra visitas, paginas, paises y dispositivos. El sitio ya trae el script (PR #10).

1. Entra a https://vercel.com, abri el proyecto `julo-portfolio`.
2. Pestana **Analytics** > **Enable** (plan Hobby, gratis).
3. Mientras no este activado, el navegador muestra un 404 de `/_vercel/insights/script.js` en la consola; no afecta a los visitantes.
4. Con el siguiente deploy empiezan a aparecer datos en esa pestana.

## 5. Curriculum vitae (EN y ES)

1. Actualiza los dos CV con:
   - Smartworks
   - Huawei, con numeros cuando termine el evento
   - Telefono +34 640 193 285 (los PDF actuales tienen el numero argentino viejo)
   - El titulo "Technical Event Director" / "Director tecnico de eventos", para que coincida con el sitio
2. Exportalos a PDF y pasamelos.
3. Yo hago lo siguiente:
   - Los renombro sin espacios, por ejemplo `julian-martinez-gomez-cv-en.pdf` y `julian-martinez-gomez-cv-es.pdf`.
   - Comprimo el ES: hoy pesa 1.6 MB contra 0.5 MB del EN.
   - Actualizo los links de descarga.
   - Borro los PDF viejos y deployo.
4. Despues de publicarlos, abri los dos botones de descarga en el sitio para confirmar que bajan el archivo nuevo.

## Otros pendientes del sitio

- Actualizar el texto de Huawei en pasado, con numeros, despues del evento.
- Si tenes los testimonios originales en espanol, pasamelos para reemplazar las traducciones.
