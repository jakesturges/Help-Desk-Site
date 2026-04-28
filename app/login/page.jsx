import LoginClient from "./LoginClient";

export default async function LoginPage({ searchParams }) {
  const callbackUrl =
    typeof searchParams?.callbackUrl === "string" ? searchParams.callbackUrl : "/";

  return <LoginClient callbackUrl={callbackUrl} />;
}

