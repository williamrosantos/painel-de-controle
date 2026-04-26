import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-10 items-center justify-center rounded-[6px] bg-ink">
            <span className="text-sm font-bold text-canvas">MC</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-card text-ink">
            Mission Control
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Central de Agentes — acesso restrito.
          </p>
        </div>

        <div className="rounded-card bg-canvas p-8 shadow-card">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
