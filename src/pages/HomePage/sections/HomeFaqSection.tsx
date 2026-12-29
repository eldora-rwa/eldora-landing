import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/constants";
import { AsciiRipple } from "../components/AsciiRipple";

export function FaqSection() {
  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <div className="faq-grid">
          <h2>
            Straight
            <br />
            answers.
          </h2>
          <FaqList items={faqs} defaultValue="0" />
        </div>
        <div className="cta-box">
          <AsciiRipple />
          <h2>Your account, your key, your plan.</h2>
          <a className="btn btn-white" href="https://app.eldora.do/">
            Open your account
          </a>
        </div>
      </div>
    </section>
  );
}

export function FaqList({
  items,
  defaultValue,
}: {
  items: { title: string; content: string }[];
  defaultValue?: string;
}) {
  return (
    <Accordion type="single" collapsible defaultValue={defaultValue}>
      {items.map((item, i) => (
        <AccordionItem className="qa" key={item.title} value={`${i}`}>
          <AccordionTrigger>
            {item.title.replace(/^\d+\.\s*/, "")}
          </AccordionTrigger>
          <AccordionContent>
            <p>{item.content}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
