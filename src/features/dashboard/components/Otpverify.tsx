import OTPEmailVerify from "./OtpEmailVerify";

export const handleOtpOpen = (props: {
  openModal: any;
  close: any;
  tabs: string;
  description: string;
  setOpen?: any;
}) => {
  const { close, description, openModal, tabs, setOpen } = props;
  openModal({
    title: `${tabs == "email" ? "Email" : "NIN"} Verification`,
    size: "md",
    description,
    component: (
      <OTPEmailVerify closeModal={close} tabs={tabs} setOpen={setOpen} />
    ),
  });
};
