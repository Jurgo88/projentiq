// Slug = názov súboru.
export default defineBlogPost({
  datePublished: '2026-12-22',
  cover: {
    sk: {
      tag: 'Automatizácia',
      card: { badge: 'AI', label: 'Triedenie firemných e-mailov', text: 'Môže AI triediť poštu, bez toho aby niečo odišlo samo?' },
      headline: 'AI poštu roztriedi.',
      highlight: 'Rozhodnúť má stále človek.',
      footnote: '3 skupiny e-mailov a pravidlá kontroly.'
    },
    cs: {
      tag: 'Automatizace',
      card: { badge: 'AI', label: 'Třídění firemních e-mailů', text: 'Může AI třídit poštu, aniž by něco odešlo samo?' },
      headline: 'AI poštu roztřídí.',
      highlight: 'Rozhodnout má stále člověk.',
      footnote: '3 skupiny e-mailů a pravidla kontroly.'
    },
    en: {
      tag: 'Automation',
      card: { badge: 'AI', label: 'Sorting company email', text: 'Can AI sort email without sending replies alone?' },
      headline: 'AI can sort the inbox.',
      highlight: 'A person still decides.',
      footnote: '3 groups of email and review rules.'
    }
  },
  imageAlt: {
    sk: 'Tmavá grafika ProjentIQ s otázkou, či môže AI triediť poštu, bez toho aby niečo odišlo samo, a odpoveďou: AI poštu roztriedi, rozhodnúť má stále človek.',
    cs: 'Tmavá grafika ProjentIQ s otázkou, zda může AI třídit poštu, aniž by něco odešlo samo, a odpovědí: AI poštu roztřídí, rozhodnout má stále člověk.',
    en: 'Dark ProjentIQ graphic asking whether AI can sort email without sending replies alone, with the answer: AI can sort the inbox, a person still decides.'
  },
  tags: ['Automation', 'AI', 'Processes'],
  content: {
    sk: {
      title: 'Ako triediť firemné e-maily pomocou AI a nič nepustiť bez kontroly',
      perex: 'AI vie e-maily roztriediť a pripraviť odpoveď. Kľúčové je, čo smie urobiť sama a čo vždy potvrdí človek. Ukážeme, ako si to nastaviť.',
      sections: [
        {
          heading: 'Začnite tým, čo sa v schránke opakuje',
          paragraphs: [
            'Spoločná schránka ako info@ alebo objednavky@ býva zmes rôznych vecí: objednávky, faktúry od dodávateľov, otázky zákazníkov, reklamácie, ponuky a spam. Väčšina z nich patrí do niekoľkých známych skupín a práve tie sa dajú triediť pravidelne.',
            'Prejdite si posledné dva týždne schránky a každý e-mail zaraďte do skupiny. Ak vám vyjde päť alebo šesť skupín, ktoré sa neustále opakujú, máte dobrého kandidáta na automatizáciu.'
          ]
        },
        {
          heading: 'Rozdeľte e-maily podľa toho, čo smie AI urobiť',
          items: [
            { title: 'Len roztriediť', text: 'Faktúry, newslettre a oznámenia o doručení. AI ich zaradí do priečinka alebo fronty, odpoveď nie je potrebná.' },
            { title: 'Pripraviť návrh odpovede', text: 'Opakované otázky na dostupnosť, termíny či postup. AI napíše návrh, človek ho prečíta a odošle.' },
            { title: 'Vždy človek', text: 'Reklamácie, sťažnosti, zmluvy, platby a všetko, kde sa rozhoduje o peniazoch alebo vzťahu so zákazníkom. AI môže e-mail najviac označiť ako dôležitý.' }
          ]
        },
        {
          heading: 'Nastavte pravidlá kontroly ešte pred spustením',
          ordered: true,
          items: [
            { title: 'Odosielanie je vždy ľudské', text: 'Žiadna odpoveď neodíde, kým ju človek neschváli.' },
            { title: 'Neistota ide na kontrolu', text: 'Ak si systém nie je istý skupinou alebo obsahom, e-mail zostane v rade na ručné posúdenie.' },
            { title: 'Citlivé témy sa nikdy nerobia samé', text: 'Určte zoznam slov a typov správ, ktoré idú vždy k človeku.' },
            { title: 'Opravy sa zapisujú', text: 'Keď človek zmení zaradenie alebo text odpovede, uložte si dôvod. Pomôže to doladiť pravidlá.' }
          ]
        },
        {
          heading: 'Zmerajte, či triedenie naozaj pomáha',
          paragraphs: [
            'Počas dvoch týždňov si zapisujte, koľko e-mailov denne príde, koľko času zaberie ich roztriedenie a ako dlho trvá, kým zákazník dostane prvú odpoveď. Stačí tabuľka.',
            'Po spustení pilota merajte to isté a pridajte jedno číslo navyše: v koľkých prípadoch človek musel opraviť zaradenie alebo návrh odpovede. Ak opráv nie je menej a čas sa neskrátil, pravidlá treba upraviť, nie rozšíriť.'
          ]
        },
        {
          heading: 'Kde to zlyháva',
          paragraphs: [
            'AI sa môže pomýliť pri ironickom alebo nejasnom texte, pri e-maili s viacerými požiadavkami alebo pri správe, kde dôležitá informácia je len v prílohe. Preto potrebujete frontu na kontrolu a pravidlo, že odpoveď nikdy neodchádza automaticky.',
            'Nevhodné je to aj tam, kde sa pošta nedá rozumne rozdeliť do skupín, alebo kde nikto nevie povedať, čo je správna odpoveď. Najprv ustáľte postup, potom ho automatizujte.'
          ]
        },
        {
          heading: 'Ako to vieme postaviť my',
          paragraphs: [
            'ProjentIQ napája AI agentov na e-mail a ďalšie systémy, ktoré firma už používa. Sporné polia sú zvýraznené na kontrolu, nič sa nezapíše bez schválenia človekom a systém sa učí z opráv. Ukážku vieme pripraviť bezplatne na vašich dátach.'
          ]
        }
      ],
      takeaway: 'Nechajte AI robiť rutinné triedenie, no odosielanie a citlivé rozhodnutia nechajte človeku. Dobré nastavenie poznáte podľa toho, že vždy viete, čo systém urobil sám a čo čaká na vás.'
    },
    cs: {
      title: 'Jak třídit firemní e-maily pomocí AI a nic nepustit bez kontroly',
      perex: 'AI umí e-maily roztřídit a připravit odpověď. Klíčové je, co smí udělat sama a co vždy potvrdí člověk. Ukážeme, jak si to nastavit.',
      sections: [
        {
          heading: 'Začněte tím, co se ve schránce opakuje',
          paragraphs: [
            'Sdílená schránka jako info@ nebo objednavky@ bývá směsicí různých věcí: objednávky, faktury od dodavatelů, dotazy zákazníků, reklamace, nabídky a spam. Většina z nich patří do několika známých skupin a právě ty se dají třídit pravidelně.',
            'Projděte si posledních čtrnáct dní schránky a každý e-mail zařaďte do skupiny. Pokud vám vyjde pět nebo šest skupin, které se neustále opakují, máte dobrého kandidáta na automatizaci.'
          ]
        },
        {
          heading: 'Rozdělte e-maily podle toho, co smí AI udělat',
          items: [
            { title: 'Jen roztřídit', text: 'Faktury, newslettery a oznámení o doručení. AI je zařadí do složky nebo fronty, odpověď není potřeba.' },
            { title: 'Připravit návrh odpovědi', text: 'Opakované dotazy na dostupnost, termíny nebo postup. AI napíše návrh, člověk ho přečte a odešle.' },
            { title: 'Vždy člověk', text: 'Reklamace, stížnosti, smlouvy, platby a vše, kde se rozhoduje o penězích nebo vztahu se zákazníkem. AI může e-mail nanejvýš označit jako důležitý.' }
          ]
        },
        {
          heading: 'Nastavte pravidla kontroly ještě před spuštěním',
          ordered: true,
          items: [
            { title: 'Odesílání je vždy lidské', text: 'Žádná odpověď neodejde, dokud ji člověk neschválí.' },
            { title: 'Nejistota jde ke kontrole', text: 'Pokud si systém není jistý skupinou nebo obsahem, e-mail zůstane ve frontě k ručnímu posouzení.' },
            { title: 'Citlivá témata se nikdy nedělají sama', text: 'Určete seznam slov a typů zpráv, které jdou vždy k člověku.' },
            { title: 'Opravy se zapisují', text: 'Když člověk změní zařazení nebo text odpovědi, uložte si důvod. Pomůže to doladit pravidla.' }
          ]
        },
        {
          heading: 'Změřte, jestli třídění opravdu pomáhá',
          paragraphs: [
            'Během dvou týdnů si zapisujte, kolik e-mailů denně přijde, kolik času zabere jejich roztřídění a jak dlouho trvá, než zákazník dostane první odpověď. Stačí tabulka.',
            'Po spuštění pilotu měřte totéž a přidejte jedno číslo navíc: v kolika případech musel člověk opravit zařazení nebo návrh odpovědi. Pokud oprav neubývá a čas se nezkrátil, pravidla je třeba upravit, ne rozšířit.'
          ]
        },
        {
          heading: 'Kde to selhává',
          paragraphs: [
            'AI se může splést u ironického nebo nejasného textu, u e-mailu s více požadavky nebo u zprávy, kde je důležitá informace jen v příloze. Proto potřebujete frontu ke kontrole a pravidlo, že odpověď nikdy neodchází automaticky.',
            'Nevhodné je to i tam, kde se pošta nedá rozumně rozdělit do skupin, nebo kde nikdo neumí říct, jaká je správná odpověď. Nejprve ustalte postup, pak ho automatizujte.'
          ]
        },
        {
          heading: 'Jak to umíme postavit my',
          paragraphs: [
            'ProjentIQ napojuje AI agenty na e-mail a další systémy, které firma už používá. Sporná pole jsou zvýrazněná ke kontrole, nic se nezapíše bez schválení člověkem a systém se učí z oprav. Ukázku umíme připravit zdarma na vašich datech.'
          ]
        }
      ],
      takeaway: 'Nechte AI dělat rutinní třídění, ale odesílání a citlivá rozhodnutí nechte člověku. Dobré nastavení poznáte podle toho, že vždy víte, co systém udělal sám a co čeká na vás.'
    },
    en: {
      title: 'How to sort company email with AI without letting anything out unchecked',
      perex: 'AI can sort email and draft replies. What matters is what it may do alone and what a person always confirms. Here is how to set that up.',
      sections: [
        {
          heading: 'Start with what repeats in the inbox',
          paragraphs: [
            'A shared inbox such as info@ or orders@ is usually a mix: orders, supplier invoices, customer questions, complaints, offers and spam. Most of it falls into a handful of familiar groups, and those are the messages that can be sorted consistently.',
            'Go through the last two weeks of the inbox and place each email in a group. If you end up with five or six groups that keep coming back, you have a good candidate for automation.'
          ]
        },
        {
          heading: 'Split email by what the AI is allowed to do',
          items: [
            { title: 'Sort only', text: 'Invoices, newsletters and delivery notices. The AI files them in a folder or queue and no reply is needed.' },
            { title: 'Draft a reply', text: 'Repeated questions about availability, deadlines or procedure. The AI writes a draft; a person reads it and sends it.' },
            { title: 'Always a person', text: 'Complaints, contracts, payments and anything that decides money or a customer relationship. At most, the AI may flag the email as important.' }
          ]
        },
        {
          heading: 'Set the review rules before you start',
          ordered: true,
          items: [
            { title: 'Sending is always human', text: 'No reply goes out until a person approves it.' },
            { title: 'Uncertainty goes to review', text: 'If the system is unsure about the group or the content, the email stays in a queue for manual review.' },
            { title: 'Sensitive topics are never handled alone', text: 'Define a list of words and message types that always go to a person.' },
            { title: 'Corrections are recorded', text: 'When a person changes the category or the reply, note the reason. It helps you refine the rules.' }
          ]
        },
        {
          heading: 'Measure whether sorting actually helps',
          paragraphs: [
            'For two weeks, record how many emails arrive each day, how long sorting takes and how long a customer waits for a first reply. A simple spreadsheet is enough.',
            'After the pilot starts, measure the same things and add one more: how often a person had to correct the category or the draft. If corrections are not falling and time has not dropped, adjust the rules rather than widen the scope.'
          ]
        },
        {
          heading: 'Where it fails',
          paragraphs: [
            'AI can get it wrong with ironic or vague wording, with an email that contains several requests, or with a message where the key detail is only in an attachment. That is why you need a review queue and a rule that no reply is ever sent automatically.',
            'It is also a poor fit where the inbox cannot sensibly be split into groups, or where nobody can say what the right answer is. Settle the procedure first, then automate it.'
          ]
        },
        {
          heading: 'How we can build it',
          paragraphs: [
            'ProjentIQ connects AI agents to email and to other systems a company already uses. Uncertain fields are highlighted for review, nothing is written without a person’s approval and the system learns from corrections. We can prepare a free demo on your own data.'
          ]
        }
      ],
      takeaway: 'Let AI handle routine sorting, and keep sending and sensitive decisions with a person. You can tell the setup is good when you always know what the system did alone and what is waiting for you.'
    }
  }
})
