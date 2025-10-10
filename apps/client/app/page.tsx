import { AuthLayout } from "../../../packages/ui/src/auth-layout";
import LoginForm from "./_components/forms/Login";

export default function LoginPage() {
  return (
    <AuthLayout imagePath="/tsk-image.png">
      <LoginForm />
      {/* <p>Ola</p> */}
    </AuthLayout>
  );
}
