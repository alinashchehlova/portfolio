import { Form as Baseform, Button, Field, Input } from "@base-ui/react";
import { FaCaretRight } from "react-icons/fa";

export const Form = () => {
  return (
    <Baseform className="flex items-stretch mt-2">
      <Field.Root>
        <Field.Control
          className="focus:border-accent focus:bg-accent/10 h-12 p-3 outline-none border border-evening-sea-300/30 w-80 bg-accent/5 text-accent"
          placeholder="example@email.com"
          render={(field) => <Input type="email" {...field} />}
        />
        <Field.Error className="text-red-500 text-xs"></Field.Error>
      </Field.Root>
      <Field.Root>
        <Field.Control
          className="flex items-center justify-center border p-3 h-12 border-accent bg-accent/80 text-primary"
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
