import { Form as Baseform, Button, Field, Input } from "@base-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaCaretRight } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { NewsletterSchema, type NewsletterForm } from "@/schema/newsletter";
import { toast } from "@/toast";
import { useState } from "react";
import cn from "cnfast";

export const Form = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm<NewsletterForm>({
    resolver: zodResolver(NewsletterSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const subscribe = async (data: NewsletterForm) => {
    reset();
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!result.ok) throw new Error(result.error);
      toast.add({
        title: "Subscription Successful",
        description: "You have been subscribed to the newsletter.",
        type: "success",
        timeout: 1500,
      });
    } catch (err: unknown) {
      console.log(err);
      toast.add({
        title: "Subscription Failed",
        description: "An unexpected error occured. Please try again later",
        type: "error",
        timeout: 1500,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Baseform
      onSubmit={handleSubmit(subscribe)}
      className="flex items-stretch mt-2"
    >
      <Field.Root disabled={isLoading || isSubmitting}>
        <Field.Control
          {...register("email", { required: true })}
          className={cn(
            "focus:border-accent focus:bg-accent/10 h-12 p-3 outline-none border border-evening-sea-300/30 w-80 bg-accent/5 text-accent",
            { "bg-red-500/20 border-red-500": !!errors.email },
          )}
          placeholder="example@email.com"
          render={(field) => <Input type="email" {...field} />}
        />
        <Field.Error
          match={!!errors.email}
          className="text-red-500 text-xs font-light data-invalid:hidden"
        >
          {errors.email?.message}
        </Field.Error>
      </Field.Root>
      <Field.Root disabled={isLoading || isSubmitting || !isValid}>
        <Field.Control
          className="flex items-center justify-center border p-3 h-12 border-accent data-disabled:bg-accent/70 bg-accent text-primary hover:translate-x-1 transition duration"
          render={(field) => (
            <Button type="submit" {...field}>
              <FaCaretRight size={20} />
            </Button>
          )}
        />
      </Field.Root>
    </Baseform>
  );
};
