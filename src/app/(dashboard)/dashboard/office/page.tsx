import { Office3DPlaceholder } from "@/components/office3d/office3d-placeholder";

export default function OfficePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-8 py-12">
      <header className="mb-10">
        <h1 className="font-sans text-4xl font-semibold leading-none tracking-heading text-ink">
          Escritório 3D
        </h1>
        <p className="mt-3 text-base text-gray-600">
          Visualização espacial dos agentes em operação.
        </p>
      </header>

      <Office3DPlaceholder />
    </div>
  );
}
