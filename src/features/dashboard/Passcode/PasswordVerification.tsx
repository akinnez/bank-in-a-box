import Button from "@/components/Button";
import CustomForm from "@/components/CustomForm";
import CustomInput from "@/components/CustomInput";
import { passwordSchema } from "@/schema/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export default function PasswordVerification({
  loading,
  onSubmit,
}: {
  loading: boolean;
  onSubmit: (data: any) => void;
}) {
  const form = useForm<any>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      password: "",
    },
  });
  const {
    control,
    formState: { errors },
  } = form;

  return (
    <>
      <CustomForm form={form} successFunction={onSubmit}>
        <CustomInput
          control={control}
          name="password"
          label="Password"
          type="password"
          error={errors.password?.message as any}
          className="border border-gray-500 bg-white! rounded-md"
          readOnly={loading}
        />

        <div>
          <Button
            className="w-full rounded-full! text-secondary! "
            disabled={loading}
            variant={"primary"}
            loading={loading}
          >
            Proceed
          </Button>
        </div>
      </CustomForm>
    </>
  );
}
