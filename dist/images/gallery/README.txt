Drop photographs in this folder and they appear in the "Building Leaders for
Tomorrow" strip on the home page, in filename order — no code change needed.

  01-campus.jpg
  02-counseling.jpg
  03-graduation.jpg

Numbering the files controls the order. JPEG or WebP, about 1200-1600px on the
long edge is plenty; the strip renders them 176-256px tall.

While this folder is empty the strip falls back to the site's existing
photographs, so the section is never blank.

Each picture also has two smaller copies beside it, 1.w480.webp and
1.w720.webp, which phones and tablets load instead. They are optional: without
them the strip shows the full picture. To make them:

  cwebp -q 76 -resize 480 0 1.webp -o 1.w480.webp
  cwebp -q 76 -resize 720 0 1.webp -o 1.w720.webp
