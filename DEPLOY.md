# Put the site online with Dokploy

The site is static files served by nginx. `Dockerfile`, `nginx.conf` and `dist/` are all it needs.

1. **DNS (Cloudflare, concordleads.cloud):** add an `A` record, name `brainglitch`, value = the IP address of the KVM 2 server. Set it to "DNS only" (grey cloud) until HTTPS works.
2. **Dokploy:** connect GitHub once under Settings, Git. Give it access to this repository only. Then create a project and an Application in it.
3. **Source:** in the application's Settings, choose GitHub, this repository, branch `main`, build path `/`. Save.
4. **Build:** set Builder to Dockerfile. Docker file: `Dockerfile`. Context path: `.` Save, then press Deploy.
5. **Networking, Add domain:** host `brainglitch.concordleads.cloud`, path `/`, container port `80`, HTTPS on, certificate Let's Encrypt.
6. Open https://brainglitch.concordleads.cloud
7. **Google:** add the address in Search Console and submit `https://brainglitch.concordleads.cloud/sitemap.xml`

## Change something
Text is in `content.mjs`. Then run `npm run build`, look at it with `npm run preview` (http://localhost:4400), then commit and push, with `dist/` included. Dokploy serves what is in `dist/`.
