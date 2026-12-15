import type { ReactNode } from "react";
import "#styles/testimonials.css";

const testimonials = [
  {
    author: "Alexandru Ciobanu",
    role: "Senior Software Developer at Rogue Research",
    // LinkedIn has no link to a single recommendation, so this opens the list.
    source: "https://www.linkedin.com/in/benjaminc-f/details/recommendations/",
    message: (
      <>It was a pleasure to work with Ben. He is <strong>intrinsically motivated</strong>, curious, and capable of absorbing, and quickly organizing vast amounts of technical information, including research literature. He is <strong>thorough and attentive to detail</strong>, but also <strong>productive</strong>. He is unafraid of working on <strong>complex systems</strong>, and helped us advance, significantly, several such projects.</>
    ),
  },
//   {
//     author: "Bob ",
//     message: `babanini
// asdf`,
//   },
//   {
//     author: "Jeff Epstein teh new yorkersd",
//     message: `babanini
// asdf`,
//   },
//   {
//     author: "Palm beach pete",
//     message: `Bombosini gosini
// tralalero tralala`,
//   },
];

interface Testimonial {
  author: string;
  role: string;
  source: string;
  message: ReactNode;
}

export default function Testimonials() {
  return (
    <div className="testimonial_carousel">
      {[0].map(() => (
        <ul className="testimonials">
          {testimonials.map(
            ({ author, role, source, message }: Testimonial, index: number) => (
              <li
                key={author}
                className="testimonial"
                style={{ "--i": index } as React.CSSProperties}
              >
                <p>{message}</p>
                <h3>{author}</h3>
                <p className="byline">
                  {role} · Recommended on{" "}
                  <a href={source} target="_blank">
                    <svg aria-hidden="true">
                      <use href="/icons.svg#linkedin-icon"></use>
                    </svg>
                    LinkedIn
                  </a>
                </p>
              </li>
            ),
          )}
        </ul>
      ))}
    </div>
  );
}
