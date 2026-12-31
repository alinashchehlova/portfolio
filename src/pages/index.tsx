import { Form } from "./form";

export function Component() {
  return (
    <section className="px-10 flex flex-col justify-center min-h-[60vh]">
      <div className="container mx-auto py-20">
        <h1 className="text-4xl md:text-7xl font-bold animate-fade-in uppercase max-w-[19ch]">
          New site under construction.
        </h1>
        <div className="mt-5 space-y-5">
          <p>
            I take projects from the first idea to the final result. I work out
            what you really need, build the plan, bring the right people
            together and keep everything moving until it's done.
          </p>
          <p>
            My background is in brand marketing, so I also think about how your
            project looks, what it says and why people should care.
          </p>
          <p>
            I've worked with business owners and international teams in the
            Netherlands, the UK, the US and Scandinavia, across fintech,
            payments, IoT, SaaS, hospitality and consumer products.
          </p>
          <p className="font-semibold">
            Subscribe to my newsletter to see what I'm working on, how it's
            going and what I learn along the way..
          </p>
        </div>
        <Form />
      </div>
    </section>
  );
}
