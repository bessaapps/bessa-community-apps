import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BsGithub, BsLinkedin, BsTwitterX } from "react-icons/bs";
import { BOOKING_LINK, KEYWORD, TITLE } from "@/lib/constants";
import { AiOutlineCalendar } from "react-icons/ai";

export default function CTASection() {
  return (
    <div className={"min-h-[calc(100vh-64px)] flex p-4"} id={"contact"}>
      <div
        className={
          "bg-primary flex grow items-center justify-center rounded-2xl"
        }
      >
        <div className={"max-w-7xl py-16 sm:py-32 px-4 sm:px-8"}>
          <div
            className={
              "text-primary-foreground text-4xl sm:text-6xl leading-[1.2] mb-4"
            }
          >
            Stop dreaming, start launching.
          </div>
          <p className={"text-primary-foreground sm:text-xl"}>
            Ready to transform your vision into a cross-platform reality? Book a
            call to discuss your project goals, timelines, and how we can bring
            your app to life on iOS, Android, and the web.
          </p>
          <div className={"flex flex-col gap-4 py-8"}>
            <div>
              <Link
                href={BOOKING_LINK}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                <Button
                  size={"lg"}
                  className={
                    "bg-background hover:bg-background text-primary cursor-pointer"
                  }
                >
                  <AiOutlineCalendar className="size-4" />
                  Book a Call
                </Button>
              </Link>
            </div>
            <p className={"text-primary-foreground"}>
              <Link href={"mailto:topher@bessaapps.com"}>
                topher@bessaapps.com
              </Link>
            </p>
          </div>
          <div className={"flex justify-end gap-4 mb-4"}>
            <Link
              href={"https://linkedin.com/company/bessaapps"}
              title={"LinkedIn"}
              target={"_blank"}
              rel={"noopener noreferrer"}
              className={"text-primary-foreground"}
            >
              <BsLinkedin className={"text-xl"} />
            </Link>
            <Link
              href={"https://github.com/bessaapps"}
              title={"GitHub"}
              target={"_blank"}
              rel={"noopener noreferrer"}
              className={"text-primary-foreground"}
            >
              <BsGithub className={"text-xl"} />
            </Link>
            <Link
              href={"https://x.com/bessaapps"}
              title={"X"}
              target={"_blank"}
              rel={"noopener noreferrer"}
              className={"text-primary-foreground"}
            >
              <BsTwitterX className={"text-xl"} />
            </Link>
          </div>
          <p className={"text-sm text-right text-primary-foreground/50"}>
            &copy; Copyright{" "}
            <Link href={"/public"} title={`${KEYWORD} - ${TITLE}`}>
              Bessa Community Apps, LLC
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
