// "use client";

// import { useState } from "react";
// import { redirect, useRouter } from "next/navigation"; // Import useRouter
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { CloudIcon } from "lucide-react";
// import axios from "axios";

// export default function AuthForm() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [name, setName] = useState("");

//   const router = useRouter(); // Initialize useRouter

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault(); // Prevent default form submission behavior
//     // console.log(isLogin ? "Logging in" : "Signing up", {
//     //   email,
//     //   password,
//     //   name,
//     // });
//     const response: any = axios.post(
//       "http://localhost:3000/auth/local/signin",
//       {
//         email: email,
//         password: password,
//       },
//     );
//     if (response.status === "true") {
//       router.push("/dash"); // Use router.push for navigation
//       localStorage.setItem("login", "true");
//     } else {
//       redirect("/auth");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500">
//       <Card className="w-full max-w-md">
//         <CardHeader className="space-y-1">
//           <div className="flex items-center justify-center mb-4">
//             <CloudIcon className="h-12 w-12 text-blue-500" />
//           </div>
//           <CardTitle className="text-2xl text-center font-bold">
//             {isLogin ? "Login" : "Sign Up"}
//           </CardTitle>
//           <CardDescription className="text-center">
//             {isLogin
//               ? "Enter your credentials to access your account"
//               : "Create an account to get started"}
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit}>
//             {!isLogin && (
//               <div className="grid gap-2 mb-4">
//                 <Label htmlFor="name">Name</Label>
//                 <Input
//                   id="name"
//                   type="text"
//                   placeholder="John Doe"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   required
//                 />
//               </div>
//             )}
//             <div className="grid gap-2 mb-4">
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 placeholder="m@example.com"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="grid gap-2">
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>
//             <Button className="w-full mt-4" type="submit">
//               {isLogin ? "Login" : "Sign Up"}
//             </Button>
//           </form>
//         </CardContent>
//         <CardFooter className="flex flex-col">
//           <p className="text-sm text-center text-gray-600">
//             {isLogin ? "Don't have an account?" : "Already have an account?"}
//             <Button
//               variant="link"
//               className="pl-1 underline"
//               onClick={handleSubmit}
//             >
//               {isLogin ? "Sign Up" : "Login"}
//             </Button>
//           </p>
//         </CardFooter>
//       </Card>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // Import useRouter
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CloudIcon } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify"; // Add react-toastify for user feedback

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const router = useRouter(); // Initialize useRouter

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission behavior

    try {
      if (!isLogin) {
        try {
          // Handle sign-up
          const response = await axios.post(
            "http://localhost:3000/auth/local/signup",
            {
              username: name,
              email: email,
              password: password,
            },
          );

          if (response.status === 201 || response.status === 200) {
            toast.success("Sign Up successful! Redirecting...");
            router.push("/dash");
            localStorage.setItem("login", "true");
          } else {
            toast.error("Sign Up failed. Please try again.");
          }
        } catch (error) {
          alert("please enter strong password");
        }
      } else {
        // Handle login
        const response = await axios.post(
          "http://localhost:3000/auth/local/signin",
          {
            email: email,
            password: password,
          },
        );

        if (response.status === 200) {
          toast.success("Login successful! Redirecting...");
          router.push("/dash");
          localStorage.setItem("login", "true");
        } else {
          alert("Invalid username / password");
          router.push("/auth");
        }
      }
    } catch (error) {
      alert("Invalid Username / password.");
      toast("Something went wrong. Please try again.");
      console.error("Error during request:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-center mb-4">
            <CloudIcon className="h-12 w-12 text-blue-500" />
          </div>
          <CardTitle className="text-2xl text-center font-bold">
            {isLogin ? "Login" : "Sign Up"}
          </CardTitle>
          <CardDescription className="text-center">
            {isLogin
              ? "Enter your credentials to access your account"
              : "Create an account to get started"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="grid gap-2 mb-4">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="grid gap-2 mb-4">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button className="w-full mt-4" type="submit">
              {isLogin ? "Login" : "Sign Up"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col">
          <p className="text-sm text-center text-gray-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <Button
              variant="link"
              className="pl-1 underline"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Sign Up" : "Login"}
            </Button>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
