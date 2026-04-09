"use client";

import { useEffect } from "react";

const DotGuide = () => {

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <>
      <div className="guide">
        <div className="container">
          <h3 className="text-center mb-4">
            <b>Complete Guide to DotNet Full Stack Development</b>
          </h3>

          <div className="accordion" id="faqAccordion">

            <AccordionItem
              parent="faqAccordion"
              id="one"
              title="1. What is .NET?"
              body={
                <p>
                  .NET is a free and open-source development platform created by Microsoft.
                  It allows developers to build applications for web, mobile, desktop,
                  cloud, and multiple operating systems such as Windows, Linux, and macOS
                  using a unified environment.
                </p>
              }
            />

            <AccordionItem
              parent="faqAccordion"
              id="two"
              title="2. What are the core components of .NET?"
              body={
                <ul>
                  <li>
                    <b>.NET Runtime:</b> Executes applications and manages memory,
                    security, and performance.
                  </li>
                  <li>
                    <b>Base Class Library (BCL):</b> Provides reusable code for common
                    tasks like file handling, networking, and data processing.
                  </li>
                  <li>
                    <b>SDKs:</b> Tools and libraries for building applications using
                    languages like C#, F#, and VB.NET.
                  </li>
                  <li>
                    <b>ASP.NET:</b> Framework used to develop web applications and APIs.
                  </li>
                  <li>
                    <b>Entity Framework:</b> ORM tool for working with databases easily.
                  </li>
                </ul>
              }
            />

            <AccordionItem
              parent="faqAccordion"
              id="three"
              title="3. Which programming languages are supported in .NET?"
              body={
                <>
                  <p>.NET supports multiple programming languages, including:</p>
                  <ul>
                    <li><b>C#:</b> The most widely used language in .NET development.</li>
                    <li><b>F#:</b> A functional programming language.</li>
                    <li><b>VB.NET:</b> Known for its simple and readable syntax.</li>
                  </ul>
                </>
              }
            />

            <AccordionItem
              parent="faqAccordion"
              id="four"
              title="4. Difference between .NET Framework and .NET Core?"
              body={
                <ul>
                  <li>
                    <b>.NET Framework:</b> Traditional version mainly used for Windows applications.
                  </li>
                  <li>
                    <b>.NET Core:</b> Modern, cross-platform, and lightweight framework.
                  </li>
                  <li>
                    <b>.NET 5+:</b> Unified platform combining features of both for all environments.
                  </li>
                </ul>
              }
            />

            <AccordionItem
              parent="faqAccordion"
              id="five"
              title="5. What can you build using .NET?"
              body={
                <ul>
                  <li>Web applications using ASP.NET and Blazor</li>
                  <li>Mobile apps using Xamarin or .NET MAUI</li>
                  <li>Desktop applications for Windows, macOS, and Linux</li>
                  <li>Cloud-based applications using Azure</li>
                  <li>IoT solutions and game development with Unity</li>
                </ul>
              }
            />

            <AccordionItem
              parent="faqAccordion"
              id="six"
              title="6. Common tools used in .NET development?"
              body={
                <ul>
                  <li>
                    <b>Visual Studio:</b> Full-featured IDE for building .NET applications.
                  </li>
                  <li>
                    <b>Visual Studio Code:</b> Lightweight and flexible code editor.
                  </li>
                  <li>
                    <b>CLI Tools:</b> Command-line utilities to build, test, and run applications.
                  </li>
                </ul>
              }
            />

            <AccordionItem
              parent="faqAccordion"
              id="seven"
              title="7. Key advantages of .NET?"
              body={
                <ul>
                  <li>Cross-platform development with a single codebase</li>
                  <li>High performance with optimized runtime</li>
                  <li>Extensive libraries and frameworks</li>
                  <li>Strong community and Microsoft support</li>
                </ul>
              }
            />

          </div>
        </div>
      </div>

      <style jsx global>{`
        .guide {
          padding: 50px 0;
          width: 100%;
        }

        .guide h3 {
          font-size: 26px;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
          color: #fd910d;
          line-height: 28px;
          font-family: 'Quicksand', sans-serif;
        }

        .guide .accordion-item {
          margin-top: 10px;
          border-left: 2px solid #fd910d;
          border-radius: 4px;
        }

        .guide .accordion-button {
          font-size: 14.5px;
          color: #fd910d;
        }

        .guide .accordion-button:not(.collapsed) {
          background-color: #fff3e0;
          color: #fd910d;
          box-shadow: none;
        }

        .guide .accordion-body {
          font-size: 14px;
          line-height: 22px;
          font-family: 'Quicksand', sans-serif;
        }

        .guide .accordion-body ul {
          padding-left: 18px;
        }

        .guide .accordion-body li {
          margin-bottom: 6px;
        }
      `}</style>
    </>
  );
};

const AccordionItem = ({ parent, id, title, body }) => (
  <div className="accordion-item mb-2">
    <h2 className="accordion-header">
      <button
        className="accordion-button collapsed"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target={`#${id}`}
      >
        <b>{title}</b>
      </button>
    </h2>

    <div
      id={id}
      className="accordion-collapse collapse"
      data-bs-parent={`#${parent}`}
    >
      <div className="accordion-body">{body}</div>
    </div>
  </div>
);

export default DotGuide;