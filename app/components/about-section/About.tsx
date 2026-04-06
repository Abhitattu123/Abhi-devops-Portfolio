import React, { useEffect } from "react";
import Link from "next/link";
import { Syne } from "next/font/google";
import { useView } from "@/contexts/ViewContext";
import { useInView } from "react-intersection-observer";
import AnimatedBody from "../ui/AnimatedBody";
import AnimatedTitle from "../ui/AnimatedTitle";

const syne = Syne({ subsets: ["latin"] });

export default function About() {
  const { setSectionInView } = useView();

  const { ref, inView } = useInView({
    threshold: 0.2,
    rootMargin: "-100px 0px",
  });

  useEffect(() => {
    if (inView) setSectionInView("about");
  }, [inView, setSectionInView]);

  return (
    <section ref={ref} className="pt-24 md:pt-[150px]" id="about">
      <AnimatedTitle
        wordSpace={"mr-[14px]"}
        charSpace={"mr-[0.001em]"}
        className={`uppercase ${syne.className} antialiased text-4xl md:text-5xl xl:text-6xl font-bold opacity-80`}
      >
        About Me
      </AnimatedTitle>

      <div className="grid grid-cols-1 lg:grid-cols-[8.5fr_3.5fr] gap-8 mt-6">
        <div className="grid grid-cols-1 antialiased gap-6 text-white/80 text-xl md:text-2xl glass-pane p-6 sm:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_40px_rgba(124,192,196,0.15)] transition-shadow duration-500">
          <AnimatedBody className="leading-[34px] md:leading-[39px]">
            I am a B.E. student specializing in Artificial Intelligence and Data Science. I am highly motivated and currently focused on actively gaining hands-on practice across different domains.
          </AnimatedBody>
          <AnimatedBody className="leading-[34px] md:leading-[39px]">
            Although I haven't worked with any organization yet, I spend my time exploring modern technologies, building personal projects, and learning best practices for software development and infrastructure.
          </AnimatedBody>
          <AnimatedBody className="inline leading-[34px] md:leading-[39px]">
            I'm continuously challenging myself to master new tools and methodologies, and I'm eager to bring my foundational knowledge to real-world challenges. Want to know more? Here's <br className="hidden md:block" />
            <Link
              className="underline"
              href={
                "https://drive.google.com/file/d/link to your drive uploaded resume"
              }
            >
              my resume
            </Link>
            .
          </AnimatedBody>
        </div>

        <div className="grid grid-cols-1 gap-4 glass-pane p-6 sm:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_40px_rgba(60,132,199,0.15)] transition-shadow duration-500">
          <div>
            <AnimatedTitle
              wordSpace={"mr-[0.5ch]"}
              charSpace={"mr-[0.001em]"}
              className="font-bold antialiased text-xl md:text-2xl mb-2"
            >
              Cloud & Infrastructure
            </AnimatedTitle>
            <AnimatedBody className="text-white/60 text-base md:text-xl leading-8">
              AWS, Azure, Docker, Kubernetes, Terraform, Ansible, Linux, Shell Scripting, Infrastructure as Code (IaC).
            </AnimatedBody>
          </div>
          <div>
            <AnimatedTitle
              wordSpace={"mr-[0.5ch]"}
              charSpace={"mr-[0.001em]"}
              className="font-bold antialiased text-xl md:text-2xl mb-2"
            >
              CI/CD & Automation
            </AnimatedTitle>
            <AnimatedBody className="text-white/60 text-base md:text-xl leading-8">
              Jenkins, GitHub Actions, GitLab CI, ArgoCD, Helm, Python, Bash, Configuration Management.
            </AnimatedBody>
          </div>
          <div>
            <AnimatedTitle
              wordSpace={"mr-[0.5ch]"}
              charSpace={"mr-[0.001em]"}
              className="font-bold antialiased text-xl md:text-2xl mb-2"
            >
              Monitoring & Security
            </AnimatedTitle>
            <AnimatedBody className="text-white/60 text-base md:text-xl leading-8">
              Prometheus, Grafana, ELK Stack, HashiCorp Vault, Security Best Practices, SSL/TLS, IAM.
            </AnimatedBody>
          </div>
        </div>
      </div>
    </section>
  );
}
