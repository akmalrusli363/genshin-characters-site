import { getAllNamecards, getUiIconPath } from "@/app/api/constants";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getNamecardCategory } from "./utils";
import FloatingBackButton from "@/app/ui/floating-back-button";
import { NameCardListClient } from "./PageComponent";
import NamecardListPlaceholder from "./namecard-placeholder";

export default function Page() {
  return (
    <>
      <FloatingBackButton backToHome={true} />
      <Suspense fallback={<NamecardListPlaceholder />}>
        <NamecardList />
      </Suspense>
    </>
  );
}

async function NamecardList() {
  const namecards = await getAllNamecards();

  if (!namecards) {
    return notFound()
  }

  const namecardData = namecards.map((namecard) => {
    return {...namecard, category: getNamecardCategory(namecard)}
  })

  return <NameCardListClient namecards={namecardData} />;
}

