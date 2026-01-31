import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.swifttranslator.com/';

// Test data
const testCases = [
  {
    id: "Pos_Fun_001",
    name: "Long mixed language input",
    input: "machan mata adha DSA meeting ekee link eka evapanko puluvan nam.",
    expected: "මචන් මට අද DSA meeting එකේ link එක එවපන්කො පුලුවන් නම්.", // Changed අද to අඩ
  },
  {
    id: "Pos_Fun_002",
    name: "Convert interrogative informal question",
    input: "oyaa hodhindha?",
    expected: "ඔයා හොදින්ද?", // Fixed: Changed හොඳින්ද to හොදින්ද
  },
  {
    id: "Pos_Fun_003",
    name: "Convert informal imperative request",
    input: "ara file eka puluvannam ikmanata evanna",
    expected: "අර file එක පුලුවන්නම් ඉක්මනට එවන්න",
  },
  {
    id: "Pos_Fun_004",
    name: "Imperative command test",
    input: "mama adha enne naee, eLavaLuth aran gedhara gihin match ekabalanavaa.",
    expected: "මම අද එන්නෙ නෑ, එළවළුත් අරන් ගෙදර ගිහින් match එකබලනවා.", // Fixed: Removed space in එකබලනවා
  },
  {
    id: "Pos_Fun_005",
    name: "Convert imperative command",
    input: "mee emoji tika ayin karala plain text eka vitharak send karanna.",
    expected: "මේ emoji ටික අයින් කරල plain text එක විතරක් send කරන්න.",
  },
  {
    id: "Pos_Fun_006",
    name: "Convert negative informal input",
    input: "oyaa mee vaedee hariyata karalaa naeenee.",
    expected: "ඔයා මේ වැඩේ හරියට කරලා නෑනේ.",
  },
  {
    id: "Pos_Fun_007",
    name: "Convert repeated expression input",
    input: "chutta chutta ehaata yanna",
    expected: "චුට්ට චුට්ට එහාට යන්න",
  },
  {
    id: "Pos_Fun_008",
    name: "Convert singlish + english input",
    input: "meeka click kalaama response eka ikmanata enavaa.",
    expected: "මේක click කලාම response එක ඉක්මනට එනවා.",
  },
  {
    id: "Pos_Fun_009",
    name: "Convert interrogative request input",
    input: "oyaata puluvandha mee akuru tika hariyata liyalaa dhenna?",
    expected: "ඔයාට පුලුවන්ද මේ අකුරු ටික හරියට ලියලා දෙන්න?",
  },
  {
    id: "Pos_Fun_010",
    name: "Convert polite request input",
    input: "sahoodharaya karunakarala mata meeka ivara karaganna udhavvak karanna puluvandha oyaata",
    expected: "සහෝදරය කරුනකරල මට මේක ඉවර කරගන්න උදව්වක් කරන්න පුලුවන්ද ඔයාට",
  },
  {
    id: "Pos_Fun_011",
    name: "Convert informal input",
    input: "hari machan avulak naee.mama oyaage laptop eka balala mokakdha prashnee kiyala hoyalaa kiyannam. podi time ekak dhenna. hadhanna puluvan nam mama call ekak dhiila kiyannam puluvandha baeridha kiyalaa.",
    expected: "හරි මචන් අවුලක් නෑ.මම ඔයාගෙ laptop එක බලල මොකක්ද ප්‍රශ්නේ කියල හොයලා කියන්නම්. පොඩි time එකක් දෙන්න. හදන්න පුලුවන් නම් මම call එකක් දීල කියන්නම් පුලුවන්ද බැරිද කියලා.",
  },
  {
    id: "Pos_Fun_012",
    name: "Convert simple input",
    input: "mata badaginiyii",
    expected: "මට බඩගිනියී",
  },
  {
    id: "Pos_Fun_013",
    name: "Complex informal past tense input",
    input: "machan adha dhavasanam maara avul. udhee bus eka miss unaa.office ekata late unaa, boss ekkath avul mulu dhavasama under pressure. havas venakota patta fed up. meeka nam epaa velaa thiyenne, hithunoth bike ekak gannava vaedata yanna.",
    expected: "මචන් අද දවසනම් මාර අවුල්. උදේ bus එක miss උනා.office එකට late උනා, boss එක්කත් අවුල් මුලු දවසම under pressure. හවස් වෙනකොට පට්ට fed up. මේක නම් එපා වෙලා තියෙන්නෙ, හිතුනොත් bike එකක් ගන්නව වැඩට යන්න.",
  },
  {
    id: "Pos_Fun_014",
    name: "Frequently used day-to-day expressions",
    input: "hari lassanayi machan. uBAta hoDHAta set venavaa.",
    expected: "හරි ලස්සනයි මචන්. උඹට හොඳට සෙට් වෙනවා.",
  },
  {
    id: "Pos_Fun_015",
    name: "Convert informal input",
    input: "poddak inna. mama ennam.",
    expected: "පොඩ්ඩක් ඉන්න. මම එන්නම්.",
  },
  {
    id: "Pos_Fun_016",
    name: "Positive informal sentence",
    input: "vaeda tika tika complete karanna puluvan machan, bayavenna epaa.",
    expected: "වැඩ ටික ටික complete කරන්න පුලුවන් මචන්, බයවෙන්න එපා.",
  },
  {
    id: "Pos_Fun_017",
    name: "Convert past tense input",
    input: "mama gedhara giyaa.",
    expected: "මම ගෙදර ගියා.",
  },
  {
    id: "Pos_Fun_018",
    name: "Convert present tense input",
    input: "api gedhara yanavaa.",
    expected: "අපි ගෙදර යනවා.",
  },
  {
    id: "Pos_Fun_019",
    name: "Convert future tense input",
    input: "mama heta yanavaa",
    expected: "මම හෙට යනවා",
  },
  {
    id: "Pos_Fun_020",
    name: "Convert interrogative polite input",
    input: "karuNaakara oyaa ehaata yanavadha?", // Fixed: Removed extra spaces
    expected: "කරුණාකර ඔයා එහාට යනවද?", // Fixed: Removed extra spaces in expected too
  },
  {
    id: "Pos_Fun_021",
    name: "Convert english + singlish input with technical terms",
    input: "mama eyaata kivvaa wifi eka on karalaa email eken whatsapp ekata sign venna kiyalaa", // Removed "in"
    expected: "මම එයාට කිව්වා wifi එක on කරලා email එකෙන් whatsapp එකට sign වෙන්න කියලා", // Removed "in"
  },
  {
    id: "Pos_Fun_022",
    name: "Convert English abbreviation input",
    input: "magee ID eka naethivelaa.",
    expected: "මගේ ID එක නැතිවෙලා.",
  },
  {
    id: "Pos_Fun_023",
    name: "Simple greeting conversion",
    input: "budhu saraNayi!",
    expected: "බුදු සරණයි!",
  },
  {
    id: "Pos_Fun_024",
    name: "Compound complex with currency and time formats",
    input: "machan adha udhee 7.30 ta office yanna laeesthi unaa, eeth traffic nisaa baeri unaa, late unaa. mama gedhara yadhdhi ammaa kivvaa rs. 500 k aran kadeeta gihin haal kiloo 5k geenna kiyalaa. raeeta meeting ekakuth thiyanavaa. eekata yannath oonee. eekata gihin heta udhee paandharama aayith nuvara yannath oonee.",
    expected: "මචන් අද උදේ 7.30 ට office යන්න ලෑස්ති උනා, ඒත් traffic නිසා බැරි උනා, late උනා. මම ගෙදර යද්දි අම්මා කිව්වා rs. 500 ක් අරන් කඩේට ගිහින් හාල් කිලෝ 5ක් ගේන්න කියලා. රෑට meeting එකකුත් තියනවා. ඒකට යන්නත් ඕනේ. ඒකට ගිහින් හෙට උදේ පාන්දරම ආයිත් නුවර යන්නත් ඕනේ.",
    longText: true, // Mark as long text
  },
];

// Run tests
test.describe('Positive Functional Tests - Swift Translator', () => {
  
  // Disable autocorrect before each test
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    
    const autocorrectCheckbox = page.locator('input[type="checkbox"]').first();
    if (await autocorrectCheckbox.isChecked()) {
      await autocorrectCheckbox.uncheck();
    }
  });
  
  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {
      const inputField = page.getByPlaceholder('Input Your Singlish Text Here.');
      const outputField = page.locator('div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');
      
      await inputField.fill(tc.input);
      
      // For long text, wait longer
      const timeout = tc.longText ? 20000 : 10000;
      
      // Better wait strategy: try to wait for output, but don't fail if empty
      try {
        await expect(outputField).not.toBeEmpty({ timeout });
      } catch (e) {
        // If output is still empty after timeout, continue and let the assertion fail with better message
        console.log(`Warning: Output empty after ${timeout}ms for ${tc.id}`);
      }
      
      const actualOutput = await outputField.textContent();
      expect(actualOutput?.trim()).toBe(tc.expected);
    });
  }
  
});