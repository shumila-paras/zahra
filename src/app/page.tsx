import React from "react";

// Reusable Testimonial component
const Testimonial = ({ name, role, company, image, quote }) => {
  return (
    <figure className="md:flex bg-slate-100 rounded-2xl p-8 md:p-0 dark:bg-slate-800 shadow-lg">
      <img
        className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto"
        src={image}
        alt={`Portrait of ${name}`}
        width="384"
        height="512"
      />
      <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
        <blockquote>
          <p className="text-lg font-medium text-slate-900 dark:text-slate-100">
            “{quote}”
          </p>
        </blockquote>
        <figcaption className="font-medium">
          <div className="text-sky-500 dark:text-sky-400">{name}</div>
          <div className="text-slate-700 dark:text-slate-400">
            {role}, {company}
          </div>
        </figcaption>
      </div>
    </figure>
  );
};

// Example Page using the Testimonial
const Page = () => {
  return (
    <div className="p-6 flex justify-center">
      <Testimonial
        name="Shumila"
        role="Staff Engineer"
        company="Algolia"
        image="/adnandani.jpg"
        quote="Tailwind CSS is the only framework that I've seen scale on large teams. It’s easy to customize, adapts to any design, and the build size is tiny."
      />
    </div>
  );
};

export default Page;
