"use client"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import {GlobeLock} from "lucide-react"
import googleLogo from "@/assets/icons/google.png"
import appleLogo from "@/assets/icons/apple.png"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const formSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  phoneNumber: z.string().min(10, {
    message: "Phone number must be at least 10 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
})





export function LoginForm() {
  const provider = new GoogleAuthProvider();


  const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    console.log(result.user);
  } catch (error) {
    console.error(error);
  }
};

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  })
  
   function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values)
  }
  return (
    <section className="flex h-screen w-screen items-center justify-center">
    {/* <img src="https://t4.ftcdn.net/jpg/02/04/10/37/360_F_204103708_fvMSQs4wodwYXLBrzWPUFlEb3pV9sRmO.jpg" className="w-[50%] h-full"/> */}
    
    <div className="w-[30%] h-full flex-col gap-6 flex items-center justify-center">
      <h2 className="text-base text-[2rem]">Register</h2>

      <div className="w-[70%] flex gap-2">
        <Button onClick={signInWithGoogle} className="w-[49%]" variant="outline"><img src={googleLogo} alt="Google Logo" className="w-5 h-5 mr-2" /> Sign in with Google</Button>
        <Button onClick={signInWithGoogle} className="w-[49%]" variant="outline"><img src={appleLogo} alt="Apple Logo" className="w-5 h-5 mr-2" /> Sign in with Apple</Button>
      </div>

    <Form {...form} >
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8  w-[70%]">
        <FormField 
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xl">Username</FormLabel>
              <FormControl>
                <Input  placeholder="shadcn" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xl">Phone Number</FormLabel>
              <FormControl>
                <Input placeholder="Phone number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xl">Email</FormLabel>
              <FormControl>
                <Input placeholder="Email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xl">Password</FormLabel>
              <FormControl>
                <Input placeholder="Password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className="w-full text-xl bg-blue-400 p-4" size={"lg"} type="submit">Submit</Button>
      </form>
    </Form>
   </div>
    </section>
  )
}