"use client";

import { useRouter } from "next/navigation";

import Choose from "@/components/form/Choose";
import NavRow from "@/components/nav/NavRow";
import Pictogram from "@/components/pictogram/Pictogram";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

import { useRequestStore } from "../_lib/requestStore";
import { trackRequest } from "../_lib/track";
import { DIY_PRICE, feeOf, URGENT_PRICE, useFees } from "../_lib/fees";
import { SITUATIONS, type SituationSlug, URGENT_NAME, URGENT_WHEN_SHORT } from "../_lib/situations";
import ButtonPictos from "./ButtonPictos";
import { Chips, MoneyChip, TimeChip } from "./ConditionChips";

// 금액 칩 — 더하면 빨강 「추가금」, 빼면 파랑 「할인」(QA 「선택지별 추가금액 시나리오」 2026-11-15). 모양은 ./Chips.
// 금액은 칩에 안 적는다(2026-11-23 사용자 「추가금이라는 글자만」) — 노션에 금액이 있을 때만 칩이 뜬다
const EXTRA = "추가금";
const DISCOUNT = "할인";

/**
 * 상황 고르기(화면 1) — 상황 입력 첫 장과 홈(QA 「랜딩페이지단계에서 첫 화면(상황입력)이 나오게」 2026-11-15)이 같이 쓴다.
 * 고른 값은 상황 주문 저장소에 바로 남아서, 홈에서 고르고 주문하기를 누르면 그대로 이어진다. 부모가 세로 간격(gap)을 정한다.
 *  - 바로배송: 강조. 어느 묶음과도 같이 고른다.
 *  - 문짝 교체 · 설치 · 가구 추가 · 가구 교체: 서로 같이 고른다. 고르면 다음 장에서 고를 품목이 그림으로 미리 보인다.
 *  - DIY · 가구 단순 수리(옛 자재 필요없는 수리): 상황을 하나라도 고르면 막힌다. 누르면 바로 그 화면으로.
 */
export default function SituationPicker({ invalid }: { invalid?: boolean }) {
  const router = useRouter();
  const s = useRequestStore();
  const anyPicked = s.situations.length > 0;
  // 금액은 노션 단가 라이브러리(2026-11-18 「한 곳으로」) — 못 읽으면 칩을 안 보인다
  const fees = useFees();
  const urgentFee = feeOf(fees, URGENT_PRICE);
  const diyFee = feeOf(fees, DIY_PRICE);
  return (
    <>
      <Choose
        multiple
        aria-label={URGENT_NAME}
        value={s.urgent ? ["urgent"] : []}
        onChange={v => s.set({ urgent: v.includes("urgent") })}
        options={[
          {
            value: "urgent",
            label: URGENT_NAME,
            emphasized: true,
            image: <Pictogram name="urgent-fix" />,
            // 조건 칩은 이름 옆(2026-11-15 사용자) — 시간은 옅은 파랑 + 시계, 금액은 꽉 찬 빨강으로 종류가 갈리게
            badge: (
              <Chips>
                <TimeChip>{URGENT_WHEN_SHORT}</TimeChip>
                {urgentFee && <MoneyChip>{EXTRA}</MoneyChip>}
              </Chips>
            ),
            description: <>오늘 바로 시공이 필요하세요? {URGENT_NAME} 서비스를 선택해보세요</>,
          },
        ]}
      />
      <Separator className="bg-gray-100" />
      <Choose<SituationSlug>
        multiple
        aria-label="상황"
        aria-invalid={invalid}
        value={s.situations}
        onChange={v => s.set({ situations: v })}
        // 고르면 다음 장에서 고를 품목이 미리 보인다(QA 「표현 변경」 펼침, 2026-11-15 사용자 「A, 글 없이 띄워만」) — 고르기는 다음 장
        options={SITUATIONS.map(x => ({
          value: x.slug,
          label: x.name,
          image: <Pictogram name={x.pictogram} />,
          // 상황 서비스비 칩은 안 보인다(2026-12-17 사용자 「금액은 숨겨, 칩을 일단 만들지 말아봐」):
          // 서비스비 = 시공비(실무자가 고르는 소·중·대·특대) + 매출이라 주문할 때는 정해지지 않는다
          description: x.subtitle,
          // 글 이름표는 오히려 읽기 어려워 픽토그램 + 밑에 이름(2026-11-15 사용자), 카드 폭 전체에 네 칸씩(QA 「4열로」)
          extra: s.situations.includes(x.slug) ? <ButtonPictos slug={x.slug} buttons={x.buttons} /> : undefined,
        }))}
      />
      <Separator className="bg-gray-100" />
      <NavRow
        card
        label={
          <>
            DIY(셀프 주문)
            {diyFee && (
              <MoneyChip tone="discount" className={cn("ml-1.5", anyPicked && "opacity-40")}>
                {DISCOUNT}
              </MoneyChip>
            )}
          </>
        }
        // 부제 — 노션 QA 「품목정리」(2026-11-15 사용자 「부제 넣어」)
        description="이미 원하는 문짝 사이즈를 아시거나, 특정 사이즈 합판 가공이 필요하면 여기로 입력해주세요"
        icon={<Pictogram name="diy-order" />}
        disabled={anyPicked}
        onClick={() => {
          trackRequest("Branch Chosen", { branch: "diy" });
          router.push("/diy");
        }}
      />
      <NavRow
        card
        // 이름·부제 — 노션 QA 「품목정리」·「단계별 가구 종류 및 시나리오 수정」의 「가구 단순 수리」(옛 「자재 필요없는 수리」)
        label="가구 단순 수리"
        description="서랍 레일이 고장났거나, 문짝이 처져서 수리가 필요하신가요?"
        icon={<Pictogram name="repair-only" />}
        disabled={anyPicked}
        onClick={() => {
          trackRequest("Branch Chosen", { branch: "repair" });
          router.push("/request/not-served");
        }}
      />
    </>
  );
}
