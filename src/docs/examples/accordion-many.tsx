import { ChevronDown } from "lucide-react"
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionPanel,
} from "../../index"
export default function Example() {
  return (
    <>
      <Accordion multiple aria-label="자주 묻는 질문">
        {["초대 링크는 어디에 있나요?", "알림은 어떻게 끄나요?"].map((v, i) => (
          <AccordionItem key={v} value={v}>
            <AccordionHeader>
              <AccordionTrigger>
                {v}
                <ChevronDown aria-hidden />
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionPanel>
              {i ? "설정에서 일정 알림을 끄세요." : "공유 메뉴에서 링크를 복사하세요."}
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  )
}
