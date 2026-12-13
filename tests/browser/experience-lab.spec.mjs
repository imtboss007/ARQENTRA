import { test, expect } from "@playwright/test";

const experiences=[
  ["particles","Particle scatter"],
  ["blueprint","Blueprint reveal"],
  ["gravity","Gravity page"],
  ["exploded","Exploded view"],
  ["jelly","Jelly scroll"],
  ["road","Page road"],
  ["flavor","Finish spin"],
  ["photo","Photo tunnel"],
  ["spiral","Spiral gallery"],
  ["letter","Letter portal"]
];

test.beforeEach(async({page})=>{
  await page.goto("/");
});

test("all ten visual experiences can be selected without changing the primary app",async({page},testInfo)=>{
  await expect(page.getByRole("heading",{name:"Ten ways to experience an idea."})).toBeVisible();
  for(const [id,title] of experiences){
    await page.locator('[data-experience="'+id+'"]').click();
    await expect(page.locator("#experienceTitle")).toContainText(title);
    await expect(page.locator('[data-experience="'+id+'"]')).toHaveAttribute("aria-pressed","true");
    await expect(page.locator("#experiencePreview")).not.toBeEmpty();
  }
  await expect(page.locator("#roomW")).toHaveValue("4200");
  await expect(page.locator("#studio")).toBeVisible();
  await page.screenshot({path:testInfo.outputPath("experience-lab.png"),fullPage:true});
});

test("particle canvas adapts its point budget to desktop and mobile viewport",async({page})=>{
  await page.locator('[data-experience="particles"]').click();
  const count=await page.locator(".experience-canvas-meta strong").textContent();
  const width=await page.evaluate(()=>window.innerWidth);
  expect(count?.trim()).toBe(width>=700?"90,000 POINTS":"18,000 POINTS");
  await expect(page.locator("#experienceCanvas")).toBeVisible();
});

test("blueprint reveal, gravity page and jelly cards are interactive",async({page})=>{
  await page.locator('[data-experience="blueprint"]').click();
  await page.locator("#blueprintReveal").evaluate((el)=>{
    el.value="72";
    el.dispatchEvent(new Event("input",{bubbles:true}));
  });
  await expect(page.locator("#blueprintRevealValue")).toHaveText("72%");
  await page.locator('[data-experience="gravity"]').click();
  await page.locator("#gravityToggle").click();
  await expect(page.locator("#gravityPage")).toHaveClass(/fallen/);
  await page.locator("#gravityToggle").click();
  await expect(page.locator("#gravityPage")).not.toHaveClass(/fallen/);
  await page.locator('[data-experience="jelly"]').click();
  await page.locator(".jelly-card").first().click();
  await expect(page.locator(".jelly-card").first()).toHaveClass(/jelly-active/);
});

test("road, finish, spiral and letter controls work",async({page})=>{
  await page.locator('[data-experience="road"]').click();
  await page.locator("#roadToggle").click();
  await expect(page.locator("#roadToggle")).toHaveText("Resume journey");
  await page.locator("#roadToggle").click();
  await expect(page.locator("#roadToggle")).toHaveText("Pause journey");
  await page.locator('[data-experience="flavor"]').click();
  await page.locator("#finishSelector").selectOption("walnut");
  await expect(page.locator("#finishSpinObject")).toHaveAttribute("data-finish","walnut");
  await expect(page.locator("#finishLabel")).toContainText("Smoked walnut");
  await page.locator('[data-experience="spiral"]').click();
  await page.locator("#spiralToggle").click();
  await expect(page.locator("#spiralGallery")).toHaveClass(/spiral-spinning/);
  await page.locator("#spiralToggle").click();
  await expect(page.locator("#spiralGallery")).not.toHaveClass(/spiral-spinning/);
  await page.locator('[data-experience="letter"]').click();
  await expect(page.locator("#letterProjectName")).toContainText("My living space");
});

test("photo tunnel consumes a local room-photo preview only",async({page})=>{
  const png=Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+nmfQAAAAASUVORK5CYII=","base64");
  await page.locator("#roomPhoto").setInputFiles({name:"room.png",mimeType:"image/png",buffer:png});
  await expect(page.locator("#roomStage img")).toBeVisible();
  await page.locator('[data-experience="photo"]').click();
  await expect(page.locator("#photoTunnelStatus")).toContainText("local room-photo preview");
  await expect(page.locator("#experienceCanvas")).toBeVisible();
});

test("exploded preview reuses the active component viewer after concept selection",async({page})=>{
  await page.locator("#generateBtn").click();
  const first=page.locator("#ideaGrid .idea").first();
  await expect(first).toBeVisible();
  await first.click();
  await expect(page.locator("#build-pack")).toBeVisible();
  await expect(page.locator("#assemblyVisual svg")).toBeVisible();
  await page.locator('[data-experience="exploded"]').click();
  await expect(page.locator(".experience-exploded-stage svg")).toBeVisible();
  await expect(page.locator(".experience-exploded-caption")).toContainText("Current component envelopes");
});

test("reduced-motion preference keeps scenes static and announces fallback",async({page})=>{
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.locator('[data-experience="particles"]').click();
  await expect(page.locator("#experienceDescription")).toContainText("Motion-reduction preference detected");
  await expect(page.locator("#experienceCanvas")).toBeVisible();
});

test("experience picker adapts its layout to narrow screens",async({page})=>{
  const width=await page.evaluate(()=>window.innerWidth);
  const columns=await page.locator(".experience-picker").evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length);
  if(width<=600)expect(columns).toBe(2);
  else if(width<=950)expect(columns).toBe(3);
  else expect(columns).toBe(5);
});

test("furniture placement requires explicit clearances and detects room-boundary violations",async({page})=>{
  await page.locator("#generateBtn").click();
  const first=page.locator("#ideaGrid .idea").first();
  await expect(first).toBeVisible();
  await first.click();
  await expect(page.locator("#furniturePlacementPlan svg")).toBeVisible();
  await expect(page.locator("#engineeringReviewGrid .review-role")).toHaveCount(8);
  await expect(page.locator("#engineeringReview")).toContainText("not AI agents");
  await expect(page.locator("#furniturePlacementChecks li").filter({hasText:"Room boundary and ceiling"})).toHaveAttribute("data-status","not_evaluated");
  await page.locator("#placementX").fill("100");
  await page.locator("#placementY").fill("100");
  await page.locator("#placementWallClearance").fill("100");
  await page.locator("#placementWallClearance").dispatchEvent("change");
  await expect(page.locator("#furniturePlacementChecks li").filter({hasText:"Room boundary and ceiling"})).toHaveAttribute("data-status","passed");
  await page.locator("#placementRotation").selectOption("90");
  await expect(page.locator("#furniturePlacementPlan svg")).toContainText("FURNITURE · 90°");
  await page.locator("#placementX").fill("4100");
  await page.locator("#placementX").dispatchEvent("change");
  await expect(page.locator("#furniturePlacementChecks li").filter({hasText:"Room boundary and ceiling"})).toHaveAttribute("data-status","failed");
  const downloadPromise=page.waitForEvent("download");
  await page.locator("#exportJson").evaluate(button=>button.click());
  const download=await downloadPromise;
  const filePath=await download.path();
  const {readFile}=await import("node:fs/promises");
  const exported=JSON.parse(await readFile(filePath,"utf8"));
  expect(exported.furniturePlacement).toMatchObject({xMM:4100,yMM:100,rotationDeg:90,wallClearanceMM:100});
  expect(exported.placementReview.checks.find(item=>item.id==="room-boundary").status).toBe("failed");
});

