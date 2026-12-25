import type { Text } from "./content";

/** Interface and alt texts that content.json does not hold. Slide copy never goes here. */
export const ui = {
  slide: { hi: "स्लाइड", en: "Slide" },
  close: { hi: "बंद करें", en: "Close" },
  rotate: { hi: "बेहतर देखने के लिए फ़ोन को आड़ा घुमाएँ", en: "Rotate your phone for a better view" },
  hindi: { hi: "हिंदी", en: "हिंदी" },
  english: { hi: "English", en: "English" },
  policeLogo: { hi: "इंदौर पुलिस कमिश्नरेट का लोगो", en: "Indore Police Commissionerate logo" },
  techFoxLogo: { hi: "Tech Fox Solution का लोगो", en: "Tech Fox Solution logo" },
  suraagLogo: { hi: "सुराग एंटी ड्रग अभियान का लोगो", en: "Suraag anti-drug campaign logo" },
  coverPhoto: {
    hi: "चित्रण: इंदौर की सड़क पर पुलिस अधिकारी हथकड़ी लगे दो लोगों को ले जाते हुए",
    en: "Illustration: police officers escort two handcuffed men down an Indore street",
  },
  websiteHome: { hi: "सुराग वेबसाइट का होम पेज", en: "Suraag website home page" },
  websitePhone: { hi: "फ़ोन पर सुराग का रिपोर्ट फ़ॉर्म", en: "Suraag report form on a phone" },
  citizenIcon: { hi: "पहचान छिपा हुआ व्यक्ति", en: "A person whose identity is hidden" },
  officerIcon: { hi: "पुलिस अधिकारी", en: "Police officer" },
  shield: { hi: "दोनों कोड के बीच सुरक्षा कवच और ताला", en: "A shield and lock between the two codes" },
  aiDocument: { hi: "फ़ोटो और विवरण वाली रिपोर्ट", en: "A report with a photo and details" },
  aiGauge: { hi: "तात्कालिकता मीटर ऊँचे स्तर पर", en: "Urgency meter at the high level" },
  aiOfficer: { hi: "अधिकारी निर्णय की पुष्टि करते हुए", en: "An officer confirms the decision" },
  hub: {
    hi: "बीच में सीनियर एडमिन, चारों ओर पाँच थाने और एक विशेष इकाई",
    en: "Senior Admin in the centre, with five stations and one special unit around it",
  },
  scan: { hi: "फ़ोटो पर AI जाँच के निशान: पैकेट और वाहन", en: "AI check markers on the photo: packet and vehicle" },
  equals: { hi: "बराबर का निशान: दोनों रिपोर्ट एक जैसी", en: "Equals sign: both reports are the same" },
  reportAPhoto: { hi: "चित्रण: पहली रिपोर्ट की फ़ोटो", en: "Illustration: photo from the first report" },
  reportBPhoto: { hi: "चित्रण: उसी घटना की दूसरे कोण से फ़ोटो", en: "Illustration: photo of the same event from another angle" },
} satisfies Record<string, Text>;
