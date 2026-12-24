import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test, type TestContext } from "node:test";

import { readSubjects } from "../src/lib/notes/read-subjects.ts";

const index = (code: string, name: string, body = "") => `---
Código: "${code}"
Nombre: ${name}
Cursada: 1C-2023
Créditos: "9"
Docentes:
  - Ana María Arias Roig
---
${body}`;

async function vault(t: TestContext, files: Record<string, string>) {
  const root = await mkdtemp(join(tmpdir(), "notes-"));
  t.after(() => rm(root, { recursive: true }));
  for (const [path, content] of Object.entries(files)) {
    await mkdir(dirname(join(root, path)), { recursive: true });
    await writeFile(join(root, path), content);
  }
  return root;
}

test("reads a subject with its units, links and assignments", async (t) => {
  const folder = "05. Quinto Año/72.20 - Redes de Información";
  const root = await vault(t, {
    [`${folder}/Redes.md`]: index(
      "72.20",
      "Redes de Información",
      `## 🔗 Links Útiles

| Recurso | Link |
| :-: | :-: |
| Guías | [Redes - Guías](https://drive.google.com/x?a=1) |
| Vacío |  |

---
## 📝 Trabajos Prácticos

| N° | Tema | Link |
| :-: | :-: | :-: |
| TPE | A \\| B | [Repositorio](https://github.com/a/b) |
| TP1 | Sin link | |
`,
    ),
    [`${folder}/Resumen.md`]: "texto",
    [`${folder}/Teoría/10. Kubernetes.md`]: "texto",
    [`${folder}/Teoría/02. ISPs, VPN y DMZ.md`]: "\n",
    [`${folder}/Teoría/Repaso final.md`]: "texto",
    [`${folder}/Teoría/Dibujo.excalidraw.md`]: "texto",
    [`${folder}/Teoría/Resources/x.md`]: "texto",
    [`${folder}/Práctica/07. Kubernetes.md`]: "texto",
  });

  const [subject] = await readSubjects(root);
  assert.ok(subject);
  assert.equal(subject.shortName, "Redes");
  assert.equal(subject.year, "5");
  assert.equal(subject.credits, 9);
  assert.deepEqual(subject.links, [
    { label: "Guías", url: "https://drive.google.com/x?a=1" },
  ]);
  assert.deepEqual(subject.assignments, [
    { kind: "TPE", title: "A | B", url: "https://github.com/a/b" },
    { kind: "TP1", title: "Sin link", url: null },
  ]);
  assert.deepEqual(
    subject.units.map(({ section, number, url, isEmpty }) => [section, number, url, isEmpty]),
    [
      ["theory", "02", "/redes-de-informacion/02-isps-vpn-y-dmz/", true],
      ["theory", "10", "/redes-de-informacion/10-kubernetes/", false],
      ["practice", "07", "/redes-de-informacion/practica/07-kubernetes/", false],
      ["loose", null, "/redes-de-informacion/resumen/", false],
    ],
  );
});

test("sorts by year and code, and never reads what is not public", async (t) => {
  const root = await vault(t, {
    "06. Electivas/82.08 - Cloud Computing/Cloud Computing.md": index("82.08", "Cloud Computing"),
    "02. Segundo Año/72.33 - POO/POO.md": index("72.33", "Programación Orientada a Objetos"),
    "02. Segundo Año/72.08 - Arqui/Arqui.md": index("72.08", "Arquitectura de Computadoras"),
    "05. Quinto Año/72.45 - Proyecto Final/PF.md": index("72.45", "Proyecto Final"),
    "Claude outputs/72.99 - Privado/X.md": index("72.99", "Privado"),
  });
  const subjects = await readSubjects(root);
  assert.deepEqual(
    subjects.map(({ year, code }) => [year, code]),
    [["2", "72.08"], ["2", "72.33"], ["e", "82.08"]],
  );
});

test("fails with a clear message", async (t) => {
  await assert.rejects(readSubjects(await vault(t, {})), /No notes found/);
  await assert.rejects(
    readSubjects(await vault(t, { "01. Primer Año/72.31 - PI/01. Datos.md": "x" })),
    /72\.31 - PI: expected one index note, found 0/,
  );
  await assert.rejects(
    readSubjects(
      await vault(t, {
        "01. Primer Año/72.31 - PI/PI.md": index("72.31", "Programación Imperativa"),
        "01. Primer Año/72.31 - PI/Teoría/01. Qué.md": "x",
        "01. Primer Año/72.31 - PI/Teoría/01. Que.md": "x",
      }),
    ),
    /Same URL \/programacion-imperativa\/01-que\//,
  );
  await assert.rejects(
    readSubjects(
      await vault(t, {
        "01. Primer Año/72.31 - PI/PI.md": '---\nCódigo: "72.31"\nNombre: PI\n---\n',
      }),
    ),
    /PI\.md: missing or invalid field "Créditos"/,
  );
});
