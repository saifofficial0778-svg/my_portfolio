// Follow-ups are complete questions because /chat receives only the latest turn.
// Each row names the detail to skip if it was already discussed, then its translations.
const projectTopics = [
  [
    /rate[ -]?limit|redis lua|रेट लिमिट/i,
    [
      [
        /outage|down|unavailable|fail.open|बंद/i,
        'What if Redis goes down in the rate limiter?',
        'Redis बंद हो तो रेट लिमिटर क्या करता है?',
        'Rate limiter mein Redis band ho toh kya hoga?',
      ],
      [
        /tests?|टेस्ट/i,
        'How did Saif test the rate limiter?',
        'रेट लिमिटर के टेस्ट कैसे किए?',
        'Rate limiter ko kaise test kiya?',
      ],
      [
        /atomic|race condition|एक साथ/i,
        'How does the rate limiter avoid race conditions?',
        'रेट लिमिटर एक साथ आई रिक्वेस्ट कैसे सँभालता है?',
        'Rate limiter parallel requests kaise sambhalta hai?',
      ],
      [
        /algorithm|token bucket|एल्गोरिदम/i,
        'Which rate limiting algorithms did he use?',
        'रेट लिमिटर में कौन से एल्गोरिदम हैं?',
        'Rate limiter mein kaun se algorithms hain?',
      ],
    ],
  ],
  [
    /\bsoc\b|triage|security console|qwen|सुरक्षा कंसोल/i,
    [
      [
        /evidence|सबूत/i,
        'How does the SOC agent show evidence?',
        'SOC एजेंट सबूत कैसे दिखाता है?',
        'SOC agent evidence kaise dikhata hai?',
      ],
      [
        /20,?000|test|टेस्ट/i,
        'How was the SOC console tested?',
        'SOC कंसोल को कैसे टेस्ट किया?',
        'SOC console ko kaise test kiya?',
      ],
      [
        /analyst|human|एनालिस्ट/i,
        'What does the SOC analyst decide?',
        'SOC में फ़ैसला कौन लेता है?',
        'SOC mein final decision kaun leta hai?',
      ],
      [
        /local|offline|लोकल/i,
        'Where does the SOC model run?',
        'SOC मॉडल कहाँ चलता है?',
        'SOC model kahan chalta hai?',
      ],
    ],
  ],
  [
    /saqafi|library app|android|client work|सक़?ाफ़?ी|एंड्रॉइड/i,
    [
      [
        /private storage|protected|सुरक्षित/i,
        'How does Saqafi protect books?',
        'Saqafi की किताबें कैसे सुरक्षित हैं?',
        'Saqafi mein books kaise protect ki?',
      ],
      [
        /zoom|hardest|challenge|मुश्किल/i,
        'What was hard about the Saqafi reader?',
        'Saqafi रीडर में क्या मुश्किल था?',
        'Saqafi reader mein kya mushkil tha?',
      ],
      [
        /admin|manage|अपलोड/i,
        'What can the Saqafi admin manage?',
        'Saqafi में एडमिन क्या कर सकता है?',
        'Saqafi admin kya manage kar sakta hai?',
      ],
    ],
  ],
  [
    /personal notes|\brag\b|qdrant|नोट्स/i,
    [
      [
        /top.?1|queries|accuracy|सटीक/i,
        'How accurate was Notes RAG?',
        'Notes RAG के नतीजे कैसे थे?',
        'Notes RAG ke results kaise the?',
      ],
      [
        /clean|सफ़ाई/i,
        'How did Saif clean the RAG notes?',
        'RAG के लिए नोट्स कैसे साफ़ किए?',
        'RAG ke notes kaise clean kiye?',
      ],
      [
        /chunk|टुकड़े/i,
        'How did he split the RAG notes?',
        'RAG के नोट्स कैसे बाँटे?',
        'RAG notes ki chunking kaise ki?',
      ],
    ],
  ],
  [
    /school|erp\b|स्कूल/i,
    [
      [
        /transaction|roll.?back/i,
        'How are ERP fee payments kept consistent?',
        'ERP में फ़ीस का लेनदेन कैसे सँभाला?',
        'ERP mein fees kaise handle ki?',
      ],
      [
        /roles|rbac/i,
        'Which roles does the school ERP support?',
        'स्कूल ERP में कौन से रोल हैं?',
        'School ERP mein kya roles hain?',
      ],
      [
        /stack|mysql/i,
        'What stack powers the school ERP?',
        'स्कूल ERP का टेक स्टैक क्या है?',
        'School ERP ka tech stack kya hai?',
      ],
    ],
  ],
  [
    /resume pars|screening tool|रिज़?्यूमे पार्स/i,
    [
      [
        /schema|pydantic/i,
        'How does the resume parser validate data?',
        'रिज़्यूमे पार्सर डेटा कैसे जाँचता है?',
        'Resume parser data kaise validate karta hai?',
      ],
      [
        /rank|score/i,
        'How does the resume parser score a match?',
        'रिज़्यूमे पार्सर स्कोर कैसे देता है?',
        'Resume parser matching kaise karta hai?',
      ],
    ],
  ],
]
const topics = [
  ...projectTopics,
  [
    /open.source|pull requests?|\bprs?\b|api-shadow|chatflow|ओपन सोर्स/i,
    [
      [
        /postgis|climate/i,
        'What changed in Smart Climate Engine?',
        'Smart Climate Engine में क्या सुधारा?',
        'Smart Climate Engine mein kya improve kiya?',
      ],
      [
        /chatflow|telegram/i,
        'What did Saif fix in chatflow-agent?',
        'chatflow-agent में क्या ठीक किया?',
        'chatflow-agent mein kya fix kiya?',
      ],
      [
        /api-shadow|migration/i,
        'What did he contribute to api-shadow?',
        'api-shadow में क्या योगदान दिया?',
        'api-shadow mein kya contribution tha?',
      ],
    ],
  ],
  [
    /internship|srms connect|इंटर्नशिप/i,
    [
      [
        /login|authentication|लॉगिन/i,
        'How does SRMS Connect handle login?',
        'SRMS Connect का लॉगिन कैसे बनाया?',
        'SRMS Connect ka login kaise banaya?',
      ],
      [
        /roles|rbac|रोल/i,
        'Which roles does SRMS Connect support?',
        'SRMS Connect में कौन से रोल हैं?',
        'SRMS Connect mein kya roles hain?',
      ],
      [
        /schema|database|डेटाबेस/i,
        'How is the SRMS Connect database designed?',
        'SRMS Connect का डेटाबेस कैसा है?',
        'SRMS Connect ka database kaise design kiya?',
      ],
      [
        /learned|सीखा/i,
        'What did Saif learn during his internship?',
        'इंटर्नशिप में सैफ़ ने क्या सीखा?',
        'Internship mein Saif ne kya seekha?',
      ],
    ],
  ],
  [
    /\bmca\b|education|degree|college|leetcode|oracle|पढ़ाई|शिक्षा/i,
    [
      [
        /oracle|certif/i,
        'Which certification did Saif earn?',
        'सैफ़ ने कौन सा सर्टिफिकेट लिया?',
        'Saif ne kaunsa certificate liya?',
      ],
      [
        /2027|graduate/i,
        'When will Saif finish his MCA?',
        'सैफ़ की MCA कब पूरी होगी?',
        'Saif ki MCA kab complete hogi?',
      ],
      [
        /internship/i,
        'What did Saif build at SRMS?',
        'सैफ़ ने SRMS में क्या बनाया?',
        'Saif ne SRMS mein kya banaya?',
      ],
    ],
  ],
  [
    /contact|reach|available|relocat|hiring|location|email|संपर्क|नौकरी/i,
    [
      [
        /remote|relocat|on.site/i,
        'Where can Saif work?',
        'सैफ़ कहाँ काम कर सकता है?',
        'Saif kahan kaam kar sakta hai?',
      ],
      [
        /months?|महीने/i,
        'How long can Saif intern?',
        'सैफ़ कितने महीने इंटर्नशिप कर सकता है?',
        'Saif kitne months intern kar sakta hai?',
      ],
      [/@|email/i, 'How can I contact Saif?', 'सैफ़ से संपर्क कैसे करूँ?', 'Saif ko contact kaise karun?'],
    ],
  ],
  [
    /sheikhu|chatbot|this portfolio|शेखू/i,
    [
      [
        /groq|fastapi/i,
        'What powers this chatbot?',
        'ये चैटबॉट कैसे चलता है?',
        'Ye chatbot kaise kaam karta hai?',
      ],
      [
        /cold start|sleep/i,
        'How does Sheikhu handle cold starts?',
        'शेखू को कोल्ड स्टार्ट में क्या मदद करता है?',
        'Sheikhu cold starts kaise handle karta hai?',
      ],
    ],
  ],
  [
    /stack|backend|skill|genai|python|react|node\.?js|स्किल|बैकएंड/i,
    [
      [
        /redis/i,
        'Where has Saif used Redis?',
        'सैफ़ ने Redis कहाँ इस्तेमाल किया?',
        'Saif ne Redis kahan use kiya?',
      ],
      [
        /langgraph/i,
        'What did he build with LangGraph?',
        'LangGraph से सैफ़ ने क्या बनाया?',
        'LangGraph se Saif ne kya banaya?',
      ],
      [
        /react/i,
        'How much React experience does he have?',
        'सैफ़ को React कितना आता है?',
        'Saif ko React kitna aata hai?',
      ],
    ],
  ],
]
const general = [
  [
    /flagship/i,
    'Which project is Saif’s flagship?',
    'सैफ़ का मुख्य प्रोजेक्ट कौन सा है?',
    'Saif ka flagship project kaunsa hai?',
  ],
  [
    /saqafi/i,
    'What did Saif build for a client?',
    'क्लाइंट के लिए सैफ़ ने क्या बनाया?',
    'Client ke liye Saif ne kya banaya?',
  ],
  [
    /open.source/i,
    'What has he contributed to open source?',
    'ओपन सोर्स में क्या योगदान दिया?',
    'Open source mein kya contribute kiya?',
  ],
  [
    /roles? (is|does)|looking for/i,
    'Which roles is Saif looking for?',
    'सैफ़ किस तरह का काम चाहता है?',
    'Saif kis type ke roles dhoond raha hai?',
  ],
  [
    /strongest|deepest/i,
    'Which project does Saif know best?',
    'सैफ़ किस प्रोजेक्ट को सबसे गहराई से जानता है?',
    'Saif ka sabse strong project kaunsa hai?',
  ],
]

const language = (text) =>
  /[\u0900-\u097f]/.test(text)
    ? 2
    : /\b(kaise|kya|kaun|kaunsa|kitn\w+|kyun|hai|hain|batao|mein|kahan|kis|usne|bhai|banaya|kiya|ka|ke|ki)\b/i.test(
          text,
        )
      ? 3
      : 1
const normalize = (text) => text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '')

export function suggestQuestions(messages) {
  const reply = messages.at(-1)
  if (
    reply?.role !== 'assistant' ||
    !reply.content.trim() ||
    /^Sorry, (the chatbot|something|I couldn't)/i.test(reply.content)
  )
    return []
  const questions = messages.filter((m) => m.role === 'user').map((m) => m.content)
  const last = questions.at(-1)
  if (!last) return []
  const locale = language(last)
  const asked = new Set(questions.map(normalize))
  const relevant = topics.filter(([match]) => match.test(last))
  const related = topics.filter(([match]) => !match.test(last) && match.test(reply.content))
  // When several projects appear, offer one angle per project before a second
  // question on the same one. Prioritize topics the visitor explicitly named.
  function interleave(matches) {
    const longest = Math.max(0, ...matches.map(([, rows]) => rows.length))
    return Array.from({ length: longest }, (_, i) =>
      matches.map(([, rows]) => rows[i]).filter(Boolean),
    ).flat()
  }
  const projectsFirst = (matches) => [
    ...interleave(matches.filter((entry) => projectTopics.includes(entry))),
    ...interleave(matches.filter((entry) => !projectTopics.includes(entry))),
  ]
  const choices = [...projectsFirst(relevant), ...projectsFirst(related)]
  const unused = ([, ...labels]) => !labels.some((text) => asked.has(normalize(text)))
  const fresh = ([covered]) => !covered.test(last) && !covered.test(reply.content)
  const options = [
    ...choices.filter(fresh),
    ...choices.filter(([covered]) => !covered.test(last)),
    ...general.filter(fresh),
    ...general,
    ...interleave(topics),
  ]
  return [...new Set(options.filter(unused).map((item) => item[locale]))].slice(0, 3)
}
