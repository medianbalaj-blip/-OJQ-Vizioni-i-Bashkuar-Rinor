# Vizioni i Bashkuar Rinor — VBR

Webfaqja e organizatës joqeveritare rinore VBR. Faqe statike (HTML, CSS, JS), pa build.

## Publikimi në Vercel

**Me GitHub (rekomandohet):**
1. Ngarkoje këtë dosje si repository në GitHub.
2. Në vercel.com → **Add New → Project** → zgjidh repository-n.
3. Framework Preset: **Other**. Build Command: bosh. Output Directory: bosh (`.`).
4. **Deploy**. Çdo `git push` më pas e përditëson faqen automatikisht.

**Pa GitHub (me Vercel CLI):**
```
npm i -g vercel
vercel          # versioni provë
vercel --prod   # versioni zyrtar
```

## Përditësimi i përmbajtjes

E gjithë përmbajtja është te `assets/js/content.js`: tekstet, statistikat, aktivitetet, projektet, galeria, partnerët dhe kontaktet. Fotografitë vendosen te `assets/img/`.

- Kur të keni përmbajtjen reale: `settings.showSamples = false` dhe `settings.markTemporary = false`.
- Formularët: vendosni adresën e Formspree (ose shërbimit tuaj) te `settings.formEndpoint`. Pa të, formulari tregon qartë që nuk është lidhur.
- Pasi ta keni domenin: shkruajeni te `settings.siteUrl` dhe ndryshoni `og:image` në `index.html` me adresë të plotë (p.sh. `https://domeni.org/assets/img/og-image.jpg`) që pamja paraprake në rrjete sociale të dalë saktë.
- Kur ndryshoni CSS ose JS, rrisni numrin `?v=3` në `index.html` (p.sh. `?v=4`), që vizitorët të marrin versionin e ri.

## Shikimi lokal

```
npx serve .
```
