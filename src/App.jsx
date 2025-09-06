import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function AuthPage() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = (form, type) => {
    const newErrors = {};
    if (!form.email) newErrors.email = "Email is required";
    if (!form.password) newErrors.password = "Password is required";
    if (type === "signup") {
      if (!form.name) newErrors.name = "Name is required";
      if (!form.confirmPassword) newErrors.confirmPassword = "Please confirm your password";
      if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    }
    return newErrors;
  };

  const handleSubmit = (e, type) => {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    const validationErrors = validate(form, type);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    setTimeout(() => setLoading(false), 1500); // simulate loading
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl rounded-2xl border-0 overflow-hidden">
          <CardContent className="p-6">
            <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
              Welcome
            </h1>

            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid grid-cols-2 bg-gray-100 rounded-xl h-14 p-1 mb-6">
                <TabsTrigger
                  value="login"
                  className="flex items-center justify-center h-full rounded-lg data-[state=active]:bg-white data-[state=active]:shadow"
                >
                  Login
                </TabsTrigger>
                <TabsTrigger
                  value="signup"
                  className="flex items-center justify-center h-full rounded-lg data-[state=active]:bg-white data-[state=active]:shadow"
                >
                  Sign Up
                </TabsTrigger>
              </TabsList>


              <TabsContent value="login">
                <form onSubmit={(e) => handleSubmit(e, "login")} className="space-y-4">
                  <div>
                    <Input name="email" placeholder="Email" type="email" />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Input name="password" placeholder="Password" type="password" />
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                        ⏳
                      </motion.span>
                    ) : (
                      "Login"
                    )}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={(e) => handleSubmit(e, "signup")} className="space-y-4">
                  <div>
                    <Input name="name" placeholder="Full Name" />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <Input name="email" placeholder="Email" type="email" />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Input name="password" placeholder="Password" type="password" />
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                  </div>
                  <div>
                    <Input name="confirmPassword" placeholder="Confirm Password" type="password" />
                    {errors.confirmPassword && (
                      <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
                    )}
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                        ⏳
                      </motion.span>
                    ) : (
                      "Sign Up"
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}