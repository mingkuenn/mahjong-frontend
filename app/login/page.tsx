// import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";

export default function Login() {
  //   const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="grid md:grid-cols-2 items-center gap-6 max-w-6xl w-full">
        {/* main card content */}
        <Card className="flex flex-col bg-gray-100 rounded-2xl border h-full">
          <CardHeader>
            <CardTitle>Login to your account</CardTitle>
            <CardDescription>
              Enter your email below to login to your account
            </CardDescription>
            <CardAction>
              <Button variant="link">Sign Up</Button>
            </CardAction>
          </CardHeader>
          <CardContent className="grow flex flex-col justify-center">
            <form>
              <div className="flex flex-col gap-6 justify-center">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input id="password" type="password" required />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full">
              Login
            </Button>
            <Button variant="outline" className="w-full">
              Login with Google
            </Button>
          </CardFooter>
        </Card>
        <div className=" relative w-full aspect-square">
          <Image
            src="/image.png"
            className="fill object-contain aspect-square"
            fill
            priority
            alt="login img"
          ></Image>
        </div>
      </div>
    </div>
  );
}
