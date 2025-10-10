import { AuthLayout } from "../../../../packages/ui/src/auth-layout";
import SignUpForm from "../_components/forms/Signup";



export default function CreateAccount() {
  return (
    <AuthLayout imagePath="/tsk-image.png">
      <SignUpForm />
      {/* <p>Ola</p> */}
    </AuthLayout>
  );
}
