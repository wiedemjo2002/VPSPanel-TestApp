import { prisma } from "../lib/prisma";

export const dynamic = "force-dynamic";

export default async function Page() {
  await prisma.deploymentCheck.create({ data: { version: "v1" } });
  const count = await prisma.deploymentCheck.count();
  return (
    <main>
      <h1>VPSPanel Next.js + PostgreSQL</h1>
      <p data-testid="version">version=v1</p>
      <p data-testid="database">database=connected</p>
      <p data-testid="rows">rows={count}</p>
    </main>
  );
}
