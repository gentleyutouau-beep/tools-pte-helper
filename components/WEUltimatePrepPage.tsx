'use client'
import { ESSAYS } from './WEPredictionPage'

type MemoryGroup = {
  title: string
  coreView: string
  useFor: string
  sharedPoints: string[]
  essayIds: string[]
}

type WritingKit = {
  bodyOne: string[]
  examples: string[]
  bodyTwo: string[]
  problems: string[]
  solutions: string[]
  conclusion: string
}

const MEMORY_GROUPS: MemoryGroup[] = [
  {
    title: '环境与气候行动',
    coreView: 'environmental problems should be solved through government leadership, clear rules and public cooperation',
    useFor: '气候变化、全球问题、污染/环保责任类题目可以共用',
    sharedPoints: ['governments can make laws and invest in green technology', 'companies and individuals should support practical environmental action'],
    essayIds: ['climate-responsibility', 'global-problems', 'climate-area-focus'],
  },
  {
    title: '交通、城市与居住',
    coreView: 'good planning can improve daily life, reduce pressure and make cities more convenient',
    useFor: '公共交通、城市扩张、建筑设计、城市/乡村选择类题目可以共用',
    sharedPoints: ['public services and planning affect commuting, cost and safety', 'balanced development should consider both convenience and long-term quality of life'],
    essayIds: ['public-transport-roads', 'cheaper-public-transport', 'building-design', 'city-or-countryside'],
  },
  {
    title: '考试与学校规则',
    coreView: 'school rules are useful when they are fair, clear and combined with support',
    useFor: '考试是否有效、迟交扣分等 assessment / discipline 题目可以共用',
    sharedPoints: ['rules encourage responsibility and regular study habits', 'schools should avoid excessive pressure and offer guidance in special situations'],
    essayIds: ['formal-exams', 'late-submission'],
  },
  {
    title: '实践学习与教育价值',
    coreView: 'real experience and formal learning should support each other rather than replace each other',
    useFor: 'learning by doing、人生经验、戏剧、留学、旅行教育、学生兼职类题目可以共用',
    sharedPoints: ['experience builds independence, communication and problem-solving skills', 'formal education gives basic knowledge and structure'],
    essayIds: ['experiential-learning', 'old-plays-theatre', 'experience-best-teacher', 'study-and-employment', 'studying-abroad-overrated', 'travel-for-education'],
  },
  {
    title: '数字学习、语言与 AI',
    coreView: 'technology can support learning, but it should not completely replace human learning and judgment',
    useFor: '数字资料、外语学习、AI 翻译类题目可以共用',
    sharedPoints: ['digital tools make learning cheaper and more flexible', 'basic language ability and critical thinking are still important'],
    essayIds: ['libraries-digital-media', 'foreign-language-compulsory', 'ai-translation-language'],
  },
  {
    title: '工作时间与生活平衡',
    coreView: 'work efficiency should be balanced with health, family life and personal wellbeing',
    useFor: 'work-life balance、过度工作、未来少工作、缩短工作周、青年失业类题目可以共用',
    sharedPoints: ['long hours damage health and family relationships', 'flexible schedules and reasonable policies can improve productivity'],
    essayIds: ['work-life-balance', 'personal-life-solution', 'too-much-work', 'fewer-working-hours', 'youth-unemployment-short-week'],
  },
  {
    title: '法律、年龄与责任',
    coreView: 'reasonable laws can guide behavior and protect public interests, but they must be fair',
    useFor: '法律改变行为、父母责任、年龄限制类题目可以共用',
    sharedPoints: ['clear laws improve safety and social order', 'education and fair enforcement are needed to avoid unfair punishment'],
    essayIds: ['parents-legal-responsibility', 'law-changes-behavior', 'law-effect-human-behavior', 'age-restrictions'],
  },
  {
    title: '媒体、信息与隐私',
    coreView: 'media brings information and entertainment, but it requires responsible use and protection of privacy',
    useFor: '大众传媒、年轻人受影响、电视功能、名人隐私类题目可以共用',
    sharedPoints: ['media spreads information quickly and shapes public opinion', 'misleading information and privacy problems should be controlled'],
    essayIds: ['mass-communications', 'media-young-people', 'television-functions', 'famous-privacy'],
  },
  {
    title: '商业、消费与经济政策',
    coreView: 'economic development is positive when it protects fairness, trust and long-term stability',
    useFor: '商场、小店、员工参与决策、营销策略、最高工资类题目可以共用',
    sharedPoints: ['business decisions affect consumers, workers and local communities', 'short-term profit should be balanced with trust and fairness'],
    essayIds: ['shopping-malls', 'workers-decision-making', 'marketing-reputation-discounts', 'maximum-wage'],
  },
  {
    title: '科技与健康进步',
    coreView: 'new technology is beneficial when it solves real problems and its risks are managed',
    useFor: '新发明、医疗技术、寿命延长类题目可以共用',
    sharedPoints: ['technology can improve health, efficiency and quality of life', 'cost, access and over-reliance should be carefully managed'],
    essayIds: ['new-invention', 'medical-technology'],
  },
  {
    title: '文化、旅游与历史保护',
    coreView: 'cultural value and economic development should be balanced through careful planning',
    useFor: '旅游利弊、历史建筑修复类题目可以共用',
    sharedPoints: ['culture and tourism can create jobs and preserve identity', 'governments should control damage to local life and public budgets'],
    essayIds: ['tourism-less-developed', 'historic-buildings'],
  },
  {
    title: '儿童成长与现代压力',
    coreView: 'modern life gives children more opportunities, but also creates more pressure and risks',
    useFor: '21世纪孩子成长难不难这类题目单独记这一套即可',
    sharedPoints: ['children have better education and technology than before', 'academic pressure, online risks and family support are key problems'],
    essayIds: ['children-21st-century'],
  },
]

const essayById = new Map(ESSAYS.map(essay => [essay.id, essay]))
const totalGrouped = MEMORY_GROUPS.reduce((sum, group) => sum + group.essayIds.length, 0)

const WRITING_KITS: Record<string, WritingKit> = {
  '环境与气候行动': {
    bodyOne: [
      'environmental protection brings long-term benefits to public health and future generations',
      'government leadership is necessary because climate and pollution problems affect the whole society',
      'clear rules can push companies and individuals to reduce waste, save energy and control emissions',
    ],
    examples: [
      'governments can invest in renewable energy, public transport and recycling systems',
      'large companies can use cleaner production methods and reduce plastic or carbon emissions',
      'climate education can encourage ordinary people to save electricity and choose greener lifestyles',
    ],
    bodyTwo: [
      'however, environmental action may face high costs and slow public cooperation',
      'some companies may resist change because green technology requires extra investment',
    ],
    problems: ['weak regulation', 'high costs', 'low public awareness', 'dependence on fossil fuels'],
    solutions: ['stronger environmental laws', 'green technology investment', 'public education campaigns', 'cooperation between governments, companies and individuals'],
    conclusion: 'environmental problems can be solved only when government action, business responsibility and public participation work together',
  },
  '交通、城市与居住': {
    bodyOne: [
      'better urban planning improves daily life by making transport, housing and public services more convenient',
      'public transport and practical building design can reduce commuting pressure and improve safety',
      'well-planned cities give residents easier access to schools, hospitals, jobs and public spaces',
    ],
    examples: [
      'buses and trains can move many people at the same time and reduce traffic jams',
      'safe buildings with enough light and public areas can improve work efficiency and community life',
      'people living in well-planned cities can save time and enjoy cleaner parks and safer roads',
    ],
    bodyTwo: [
      'nevertheless, urban development may create high costs, crowding and unfair access',
      'if planning is poor, new roads, buildings or cheap transport may not solve people’s real problems',
    ],
    problems: ['traffic congestion', 'high construction costs', 'crowded services', 'poor planning'],
    solutions: ['long-term city planning', 'fair government funding', 'better service management', 'balanced development between cities and countryside'],
    conclusion: 'urban development is positive when it improves convenience without ignoring cost, fairness and quality of life',
  },
  '考试与学校规则': {
    bodyOne: [
      'clear school rules help students develop discipline, responsibility and regular study habits',
      'formal examinations and deadline policies can give schools a simple way to measure learning progress',
      'fair assessment encourages students to review knowledge and manage their time carefully',
    ],
    examples: [
      'written exams can show whether students remember key facts and can organize ideas under pressure',
      'deadlines help students avoid delaying important tasks until the last minute',
      'teacher feedback after exams or late work can help students find weak points and improve',
    ],
    bodyTwo: [
      'however, school rules can create pressure if they are too strict or used without support',
      'one single assessment method cannot fully measure creativity, teamwork or practical skills',
    ],
    problems: ['excessive academic pressure', 'limited creativity', 'unexpected illness', 'unequal learning conditions'],
    solutions: ['balanced assessment', 'project work', 'extension applications', 'teacher guidance and mental support'],
    conclusion: 'school rules are useful when they are fair, flexible and combined with practical support',
  },
  '实践学习与教育价值': {
    bodyOne: [
      'real experience makes education more practical because students can apply knowledge in real situations',
      'experiential learning develops independence, communication, teamwork and problem-solving skills',
      'formal learning still provides the basic knowledge that makes experience more meaningful',
    ],
    examples: [
      'science students can understand theories better by doing experiments',
      'studying overseas or travelling can help students become independent and open-minded',
      'students who study old plays can understand language, culture and human nature more deeply',
    ],
    bodyTwo: [
      'however, experience-based learning may be expensive, time-consuming or hard to organize fairly',
      'students may lose focus if practical activities are not connected to clear academic goals',
    ],
    problems: ['high costs', 'limited time', 'uneven participation', 'lack of teacher guidance'],
    solutions: ['careful course design', 'financial support', 'teacher guidance', 'a balance between classroom learning and real experience'],
    conclusion: 'the best education combines formal knowledge with real experience, instead of depending on only one method',
  },
  '数字学习、语言与 AI': {
    bodyOne: [
      'digital tools can make learning more flexible, cheaper and easier to access',
      'online materials and AI translation help students get information quickly and study at their own pace',
      'technology is especially useful for learners who cannot easily access traditional resources',
    ],
    examples: [
      'digital libraries allow students to read materials anywhere without carrying heavy books',
      'online courses can help students in remote areas learn from good teachers',
      'AI translation can support basic communication when people travel or study foreign texts',
    ],
    bodyTwo: [
      'however, technology should not replace human learning, critical thinking or language ability',
      'students may rely too much on digital tools and lose the chance to build deeper understanding',
    ],
    problems: ['over-reliance on technology', 'false online information', 'weaker language ability', 'unequal access to devices'],
    solutions: ['digital literacy education', 'basic language learning', 'teacher guidance', 'using technology as a support tool'],
    conclusion: 'technology should support learning, but students still need knowledge, judgment and communication skills',
  },
  '工作时间与生活平衡': {
    bodyOne: [
      'a healthy work-life balance protects mental health, family relationships and long-term productivity',
      'reasonable working hours allow employees to rest, learn new skills and spend time with family',
      'flexible work arrangements can improve job satisfaction and reduce stress',
    ],
    examples: [
      'employees who get enough rest can make better decisions and work more efficiently',
      'parents need time to communicate with children and support their education',
      'shorter working weeks may help young workers find jobs and reduce burnout',
    ],
    bodyTwo: [
      'however, modern work culture often makes it difficult to separate work from private life',
      'high living costs and strong competition may force people to work longer hours',
    ],
    problems: ['workplace stress', 'poor sleep', 'weak family communication', 'unemployment pressure'],
    solutions: ['flexible schedules', 'clear work boundaries', 'reasonable management', 'government labor policies'],
    conclusion: 'work should support a better life, so productivity must be balanced with health and family needs',
  },
  '法律、年龄与责任': {
    bodyOne: [
      'reasonable laws guide behavior and protect public safety, especially when personal actions affect others',
      'clear legal rules help people understand their responsibilities and avoid harmful behavior',
      'age limits and parental responsibility can protect children and maintain social order',
    ],
    examples: [
      'traffic laws make drivers follow speed limits and wear seat belts',
      'smoking bans can protect public health and change daily habits',
      'parents can teach children basic rules about honesty, respect and safety',
    ],
    bodyTwo: [
      'however, laws may be unfair if they are too strict or ignore individual situations',
      'legal punishment alone cannot solve problems without education and public understanding',
    ],
    problems: ['unfair punishment', 'weak enforcement', 'lack of legal awareness', 'reduced personal freedom'],
    solutions: ['fair punishment', 'clear enforcement', 'legal education', 'reasonable age standards'],
    conclusion: 'laws are effective when they are fair, practical and supported by education',
  },
  '媒体、信息与隐私': {
    bodyOne: [
      'media gives people quick access to information, entertainment and public discussion',
      'television, news and social media can shape opinions and raise awareness of important issues',
      'responsible media can help people learn, relax and stay connected with society',
    ],
    examples: [
      'news platforms can spread important information during public emergencies',
      'educational programs can help young people learn about health, science and society',
      'television can provide companionship and relaxation for people who live alone',
    ],
    bodyTwo: [
      'however, media can also spread misleading information and invade personal privacy',
      'young people may be strongly influenced by advertising, unrealistic lifestyles or biased opinions',
    ],
    problems: ['misleading information', 'privacy concerns', 'commercial pressure', 'negative influence on teenagers'],
    solutions: ['media literacy education', 'responsible journalism', 'privacy protection', 'parental guidance'],
    conclusion: 'media is valuable when information is reliable and privacy is respected',
  },
  '商业、消费与经济政策': {
    bodyOne: [
      'business development can create jobs, improve services and give consumers more choices',
      'companies benefit when they listen to workers, protect reputation and build consumer trust',
      'fair economic policies can support long-term stability instead of only short-term profit',
    ],
    examples: [
      'shopping malls provide restaurants, services and entertainment in one place',
      'workers often understand customer needs because they deal with daily tasks directly',
      'companies with a good reputation can keep loyal customers without constant discounts',
    ],
    bodyTwo: [
      'however, business decisions may harm small shops, workers or fairness if they focus only on profit',
      'some economic policies may reduce motivation or create pressure on small businesses',
    ],
    problems: ['unfair competition', 'loss of local shops', 'slow decision-making', 'short-term marketing'],
    solutions: ['support for small businesses', 'honest marketing', 'worker participation rules', 'fair wage and tax policies'],
    conclusion: 'economic development is positive when it balances profit, fairness and long-term trust',
  },
  '科技与健康进步': {
    bodyOne: [
      'new technology can solve practical problems and improve people’s quality of life',
      'medical technology and useful inventions can make society healthier, safer and more efficient',
      'innovation creates new opportunities in healthcare, transport, communication and daily services',
    ],
    examples: [
      'medical technology can help doctors detect diseases earlier and treat patients more effectively',
      'smart assistants can remind people of tasks and make daily life more convenient',
      'new inventions can save time and improve access to important services',
    ],
    bodyTwo: [
      'however, technology may create high costs, unequal access and over-reliance',
      'some people may not benefit equally if advanced services are expensive or difficult to use',
    ],
    problems: ['high medical costs', 'unequal access', 'privacy concerns', 'over-reliance on devices'],
    solutions: ['affordable healthcare', 'public support programs', 'technology training', 'clear regulations'],
    conclusion: 'technology is a blessing when it solves real problems and its risks are properly managed',
  },
  '文化、旅游与历史保护': {
    bodyOne: [
      'culture and tourism can support local identity, education and economic development',
      'historic buildings and tourism help people understand the past and attract visitors',
      'cultural resources can create jobs and support small businesses in local communities',
    ],
    examples: [
      'tourism can create jobs in hotels, restaurants and transport services',
      'restored historic buildings can teach young people about national history',
      'visitors can learn about local traditions while local residents gain income',
    ],
    bodyTwo: [
      'however, tourism and restoration projects may be expensive and may disturb local life',
      'governments should not ignore basic housing and public services while protecting culture',
    ],
    problems: ['high public spending', 'environmental damage', 'loss of local culture', 'shortage of modern housing'],
    solutions: ['sustainable tourism planning', 'cultural protection rules', 'balanced public budgets', 'community participation'],
    conclusion: 'cultural protection is valuable when it is balanced with local needs and economic reality',
  },
  '儿童成长与现代压力': {
    bodyOne: [
      'modern life gives children more learning resources, technology and opportunities than before',
      'children today can access online education, better healthcare and wider social experiences',
      'families and schools can help children develop skills for a changing world',
    ],
    examples: [
      'online resources allow children to learn languages, science and creative skills at home',
      'modern healthcare helps children grow up more safely than in the past',
      'school activities can help children build teamwork and confidence',
    ],
    bodyTwo: [
      'however, children also face stronger academic pressure, online risks and social comparison',
      'parents may have less time to guide children because of busy work schedules',
    ],
    problems: ['academic pressure', 'screen addiction', 'online safety risks', 'less family communication'],
    solutions: ['parental guidance', 'balanced school workload', 'digital safety education', 'more family time'],
    conclusion: 'children can grow well in the modern world if opportunities are balanced with protection and emotional support',
  },
}

function MaterialBox({
  title,
  items,
  className,
}: {
  title: string
  items: string[]
  className: string
}) {
  return (
    <div className={`rounded-lg border p-3 ${className}`}>
      <p className="text-sm font-black">{title}</p>
      <div className="mt-2 space-y-2">
        {items.map(item => (
          <p key={item} className="rounded-md bg-white/70 px-3 py-2 text-base font-bold leading-7">
            {item}
          </p>
        ))}
      </div>
    </div>
  )
}

export default function WEUltimatePrepPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="text-xl font-bold text-gray-900">终极备考：40 题压缩记忆</h2>
        <p className="mt-2 text-base leading-7 text-gray-500">
          按“能不能共用同一套观点句和例子”重新归类。考试时先判断题目属于哪一组，再套这一组的核心观点和展开逻辑。
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
          <span className="rounded-full bg-gray-900 px-3 py-1.5 text-white">{MEMORY_GROUPS.length} 组</span>
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-800">{totalGrouped} 题</span>
          <span className="rounded-full bg-sky-50 px-3 py-1.5 text-sky-800">每题只出现一次</span>
        </div>
      </section>

      <div className="grid gap-4">
        {MEMORY_GROUPS.map((group, index) => (
          <section key={group.title} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            {(() => {
              const kit = WRITING_KITS[group.title]
              return (
                <>
            <div className="mb-4 flex flex-col gap-2 border-b border-gray-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-bold text-emerald-700">Group {index + 1} · {group.essayIds.length} 题</p>
                <h3 className="mt-1 text-xl font-black text-gray-900">{group.title}</h3>
              </div>
              <span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-sm font-bold text-gray-600">缩记</span>
            </div>

            <div className="space-y-3 text-base leading-7">
              <div className="rounded-lg border border-violet-200 bg-violet-50 p-3 text-violet-950">
                <p className="text-sm font-bold text-violet-700">共用观点句</p>
                <p className="mt-1 font-bold">{group.coreView}</p>
              </div>
              <div className="rounded-lg border border-sky-200 bg-sky-50 p-3 text-sky-950">
                <p className="text-sm font-bold text-sky-700">适用判断</p>
                <p className="mt-1 font-bold">{group.useFor}</p>
              </div>
              <div className="rounded-lg border border-fuchsia-200 bg-fuchsia-50 p-3 text-fuchsia-950">
                <p className="text-sm font-bold text-fuchsia-700">通用展开点</p>
                <ul className="mt-2 space-y-1 font-bold">
                  {group.sharedPoints.map(point => <li key={point}>- {point}</li>)}
                </ul>
              </div>
            </div>

            {kit && (
              <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-black text-gray-500">可直接写作素材</p>
                    <h4 className="text-lg font-black text-gray-900">按这几句扩展，基本可以撑起一篇 250-300 字 WE</h4>
                  </div>
                  <span className="w-fit rounded-full bg-white px-3 py-1 text-sm font-bold text-gray-500">背这一组</span>
                </div>
                <div className="grid gap-3 lg:grid-cols-2">
                  <MaterialBox
                    title="主体段一：好处 / 重要性"
                    items={kit.bodyOne}
                    className="border-emerald-200 bg-emerald-50 text-emerald-950"
                  />
                  <MaterialBox
                    title="可套例子"
                    items={kit.examples}
                    className="border-fuchsia-200 bg-fuchsia-50 text-fuchsia-950"
                  />
                  <MaterialBox
                    title="主体段二：限制 / 反面"
                    items={kit.bodyTwo}
                    className="border-rose-200 bg-rose-50 text-rose-950"
                  />
                  <div className="space-y-3">
                    <MaterialBox
                      title="常见问题词"
                      items={kit.problems}
                      className="border-orange-200 bg-orange-50 text-orange-950"
                    />
                    <MaterialBox
                      title="建议措施词"
                      items={kit.solutions}
                      className="border-sky-200 bg-sky-50 text-sky-950"
                    />
                  </div>
                </div>
                <div className="mt-3 rounded-lg border border-violet-200 bg-violet-50 p-3 text-violet-950">
                  <p className="text-sm font-black text-violet-700">结论句</p>
                  <p className="mt-1 text-base font-black leading-7">{kit.conclusion}</p>
                </div>
              </div>
            )}

            <div className="mt-4 space-y-2">
              <p className="text-sm font-bold text-gray-500">对应题目</p>
              {group.essayIds.map(id => {
                const essay = essayById.get(id)
                if (!essay) return null
                return (
                  <div key={id} className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-base font-black text-gray-900">{essay.title}</p>
                      <span className="w-fit rounded bg-white px-2 py-1 text-xs font-bold text-gray-500">{essay.category}</span>
                    </div>
                    <p className="mt-1 text-sm leading-6 text-gray-600">{essay.prompt}</p>
                  </div>
                )
              })}
            </div>
                </>
              )
            })()}
          </section>
        ))}
      </div>
    </div>
  )
}
