"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  User,
  Mail,
  Phone,
  Lock,
  Image as ImageIcon,
  ShoppingBag,
  Store,
  Eye,
  EyeOff,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Info,
  Sparkles,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { registerSchema, type RegisterInput } from "@/schemas/auth.schema";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { useEffect, useState } from "react";
import { uploadImage } from "@/lib/upload-image";

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  useEffect(() => {
    if (!imagePreview) return;

    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setServerError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setServerError("Image size must be less than 2MB.");
      event.target.value = "";
      return;
    }

    setServerError("");
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "user", phone: "" },
  });

  const selectedRole = watch("role");

  const onSubmit = async (values: RegisterInput) => {
    setServerError("");

    try {
      let imageUrl = values.image || "";

      // Upload image to ImgBB
      if (imageFile) {
        setIsUploadingImage(true);

        try {
          imageUrl = await uploadImage(imageFile);
        } finally {
          setIsUploadingImage(false);
        }
      }

      // Register user with Better Auth
      const trimmedImage = imageUrl.trim();
      const trimmedPhone = values.phone?.trim() ?? "";
      const { error } = await authClient.signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
        role: values.role,
        ...(values.role === "seller" && trimmedPhone
          ? { phone: trimmedPhone }
          : {}),
        ...(trimmedImage ? { image: trimmedImage } : {}),
      });

      if (error) {
        setServerError(error.message || "Registration failed");
        return;
      }

      router.push("/login?registered=true");
      router.refresh();
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const inputClass =
    "h-11 rounded-xl border-slate-200 bg-white pl-10 transition-all focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F0FDF4] px-4 py-10">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-300/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-orange-300/30 blur-3xl" />
        <div className="absolute right-1/4 top-1/4 h-40 w-40 rounded-full bg-yellow-200/30 blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-lg">
        {/* Brand */}
        <div className="mb-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-lg shadow-emerald-500/25">
              <ShoppingBag className="h-6 w-6" />
            </span>
            <span className="text-3xl font-extrabold tracking-tight text-slate-900">
              Beche<span className="text-emerald-600">daw</span>
              <span className="text-orange-500">.</span>
            </span>
          </Link>

          <p className="mt-2 flex items-center justify-center gap-1 text-sm text-slate-500">
            <Sparkles className="h-4 w-4 text-orange-500" />
            Buy smart. Sell easy.
          </p>
        </div>

        <Card className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-2xl shadow-emerald-900/10">
          {/* Top Gradient */}

          <CardHeader className="space-y-2 px-6 pb-5 pt-7 text-center sm:px-8">
            <div className="mx-auto mb-1 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-orange-100">
              <ShoppingBag className="h-7 w-7 text-emerald-700" />
            </div>

            <CardTitle className="text-2xl font-extrabold tracking-tight text-slate-900">
              Create your account
            </CardTitle>

            <CardDescription className="text-sm text-slate-500">
              Join Bechedaw and start buying or selling today.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-7 sm:px-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Role Selection */}
              <div className="space-y-3">
                <Label className="font-semibold text-slate-700">
                  How do you want to use Bechedaw?
                </Label>

                <div className="grid grid-cols-2 gap-3">
                  {/* Buyer */}
                  <button
                    type="button"
                    onClick={() =>
                      setValue("role", "user", {
                        shouldValidate: true,
                      })
                    }
                    className={cn(
                      "relative flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition-all duration-200 hover:-translate-y-0.5",
                      selectedRole === "user"
                        ? "border-emerald-500 bg-emerald-50 shadow-md shadow-emerald-500/10"
                        : "border-slate-200 bg-white hover:border-emerald-300",
                    )}
                  >
                    {selectedRole === "user" && (
                      <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-emerald-600" />
                    )}

                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl transition-colors",
                        selectedRole === "user"
                          ? "bg-emerald-500 text-white"
                          : "bg-emerald-100 text-emerald-700",
                      )}
                    >
                      <ShoppingBag className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">Buy</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        Discover products and shop easily.
                      </p>
                    </div>

                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                      Buyer
                    </span>
                  </button>

                  {/* Seller */}
                  <button
                    type="button"
                    onClick={() =>
                      setValue("role", "seller", {
                        shouldValidate: true,
                      })
                    }
                    className={cn(
                      "relative flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition-all duration-200 hover:-translate-y-0.5",
                      selectedRole === "seller"
                        ? "border-orange-500 bg-orange-50 shadow-md shadow-orange-500/10"
                        : "border-slate-200 bg-white hover:border-orange-300",
                    )}
                  >
                    {selectedRole === "seller" && (
                      <CheckCircle2 className="absolute right-3 top-3 h-5 w-5 text-orange-600" />
                    )}

                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl transition-colors",
                        selectedRole === "seller"
                          ? "bg-orange-500 text-white"
                          : "bg-orange-100 text-orange-600",
                      )}
                    >
                      <Store className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">Sell</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        List your products and grow your business.
                      </p>
                    </div>

                    <span className="rounded-full bg-orange-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-orange-700">
                      Seller
                    </span>
                  </button>
                </div>

                {errors.role && (
                  <p className="text-xs text-red-500">{errors.role.message}</p>
                )}
              </div>

              {/* Seller Notice */}
              {selectedRole === "seller" && (
                <div className="flex gap-3 rounded-xl border border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 p-3.5">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />

                  <div>
                    <p className="text-sm font-bold text-orange-900">
                      Seller account approval
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-orange-800/80">
                      Your seller account will be pending admin approval. You
                      can log in immediately, but you can list products after
                      your account is approved.
                    </p>
                  </div>
                </div>
              )}

              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="font-semibold text-slate-700">
                  Full name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-600" />
                  <Input
                    id="name"
                    placeholder="John Doe"
                    className={inputClass}
                    {...register("name")}
                  />
                </div>
                {errors.name && (
                  <p className="text-xs text-red-500">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="font-semibold text-slate-700">
                  Email address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-600" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className={inputClass}
                    {...register("email")}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* Seller Phone Number */}
              {selectedRole === "seller" && (
                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className="font-semibold text-slate-700"
                  >
                    Phone number
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-500" />
                    <Input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+8801XXXXXXXXX"
                      className={cn(
                        inputClass,
                        "focus-visible:border-orange-500 focus-visible:ring-orange-500/20",
                      )}
                      aria-invalid={Boolean(errors.phone)}
                      {...register("phone")}
                    />
                  </div>
                  <p className="text-xs text-slate-400">
                    Use a valid Bangladeshi mobile number, such as 01712345678
                    or +8801712345678.
                  </p>
                  {errors.phone && (
                    <p className="text-xs text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              )}

              {/* Profile Image Upload */}
              <div className="space-y-3">
                <Label htmlFor="image" className="font-semibold text-slate-700">
                  Profile image
                  <span className="ml-1 font-normal text-slate-400">
                    (Optional)
                  </span>
                </Label>

                <div className="flex items-center gap-4">
                  {/* Image Preview */}
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Profile preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <User className="h-8 w-8 text-emerald-400" />
                    )}
                  </div>

                  {/* File Input */}
                  <div className="min-w-0 flex-1">
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="cursor-pointer rounded-xl border-slate-200 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-emerald-700"
                    />

                    <p className="mt-2 text-xs text-slate-400">
                      JPG, PNG or WebP. Maximum size 2MB.
                    </p>

                    {imageFile && (
                      <p className="mt-1 truncate text-xs font-medium text-emerald-600">
                        {imageFile.name}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="font-semibold text-slate-700"
                >
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-600" />

                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    className={`${inputClass} pr-10`}
                    {...register("password")}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-emerald-600"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-400">
                  Minimum 6 characters, including uppercase and lowercase
                  letters.
                </p>

                {errors.password && (
                  <p className="text-xs text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Server Error */}
              {serverError && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {serverError}
                </div>
              )}

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "h-12 w-full rounded-xl text-base font-bold text-white shadow-lg transition-all hover:-translate-y-0.5",
                  selectedRole === "seller"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 shadow-orange-500/20 hover:from-orange-600 hover:to-amber-600"
                    : "bg-gradient-to-r from-emerald-500 to-green-600 shadow-emerald-500/20 hover:from-emerald-600 hover:to-green-700",
                )}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isUploadingImage
                      ? "Uploading image..."
                      : "Creating account..."}
                  </>
                ) : (
                  <>
                    {selectedRole === "seller" ? (
                      <Store className="mr-2 h-4 w-4" />
                    ) : (
                      <ShoppingBag className="mr-2 h-4 w-4" />
                    )}
                    Create {selectedRole === "seller" ? "Seller" : "Buyer"}{" "}
                    Account
                  </>
                )}
              </Button>
            </form>

            {/* Login */}
            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-emerald-600 underline-offset-4 hover:text-orange-600 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>

        <p className="mt-5 text-center text-xs text-slate-400">
          © 2026 Bechedaw. Buy smart. Sell easy.
        </p>
      </div>
    </main>
  );
}
