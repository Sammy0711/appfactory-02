import { useState } from 'react'

function App() {
  const [visaType, setVisaType] = useState('')
  const [jobType, setJobType] = useState('')
  const [workHours, setWorkHours] = useState('')
  const [result, setResult] = useState(null)

  const visaTypes = [
    { value: 'engineer', label: '技術・人文知識・国際業務' },
    { value: 'student', label: '留学' },
    { value: 'dependent', label: '家族滞在' },
    { value: 'spouse', label: '日本人の配偶者等' },
    { value: 'permanent', label: '永住者' },
    { value: 'long_term', label: '定住者' },
    { value: 'specified', label: '特定技能1号' },
    { value: 'specified2', label: '特定技能2号' },
    { value: 'specific_activity', label: '特定活動' },
    { value: 'trainee', label: '技能実習' },
    { value: 'working_holiday', label: 'ワーキングホリデー' },
    { value: 'tourist', label: '短期滞在（観光）' },
  ]

  const jobTypes = [
    { value: 'office', label: '事務・オフィスワーク' },
    { value: 'it', label: 'IT・エンジニア' },
    { value: 'translation', label: '通訳・翻訳' },
    { value: 'sales_corporate', label: '法人営業・海外営業' },
    { value: 'sales_retail', label: '店舗での接客・販売' },
    { value: 'restaurant', label: '飲食店（ホール・キッチン）' },
    { value: 'factory', label: '工場・製造ライン' },
    { value: 'cleaning', label: '清掃' },
    { value: 'construction', label: '建設現場作業' },
    { value: 'nursing', label: '介護' },
    { value: 'convenience', label: 'コンビニ・スーパー' },
  ]

  const workHoursOptions = [
    { value: 'part', label: '週28時間以内（通常期間）' },
    { value: 'vacation', label: '週40時間以内（長期休業期間中）' },
    { value: 'full', label: '週28時間超（フルタイム）' },
  ]

  const checkEmployment = () => {
    if (!visaType || !jobType) {
      alert('在留資格と業務内容を選択してください')
      return
    }

    if (['student', 'dependent'].includes(visaType) && !workHours) {
      alert('労働時間を選択してください')
      return
    }

    let status = 'ng'
    let message = ''
    let details = []
    let hourLimit = null
    let checklist = []

    // 就労制限なしの在留資格（定住者を追加）
    if (['spouse', 'permanent', 'long_term'].includes(visaType)) {
      status = 'ok'
      message = '雇用可能です'
      details = [
        '就労制限がない在留資格です',
        'どのような業務でも従事可能です',
        '労働時間の制限もありません'
      ]
      checklist = [
        '在留カードの在留期限を確認',
        '在留カード番号の有効性を入管庁サイトで確認',
        '雇用契約書を作成し、労働条件を明示'
      ]
    }
    // 技術・人文知識・国際業務
    else if (visaType === 'engineer') {
      if (['office', 'it', 'translation'].includes(jobType)) {
        status = 'ok'
        message = '雇用可能です'
        details = [
          '在留資格の活動範囲内の業務です',
          '専門的な知識・技術を活かした業務に限定されます',
          '学歴・職歴と業務内容の関連性が必要です'
        ]
        checklist = [
          '本人の学歴・職歴と業務内容の関連性を確認',
          '在留カードの在留期限を確認',
          '雇用契約書に職務内容を明記'
        ]
      } else if (jobType === 'sales_corporate') {
        status = 'conditional'
        message = '条件付きで雇用可能'
        details = [
          '法人営業・海外営業は専門性が認められる場合があります',
          '本人の学歴・職歴との関連性が重要です',
          '単なる店頭販売・接客は認められません'
        ]
        checklist = [
          '本人の学歴（専攻）と営業内容の関連性を確認',
          '業務内容が「専門的知識を活用する営業」か確認',
          '不明な場合は専門家に相談'
        ]
      } else if (jobType === 'sales_retail') {
        status = 'ng'
        message = '原則雇用できません'
        details = [
          '店頭での接客・販売は「技術・人文知識・国際業務」の活動範囲外です',
          '単純労働とみなされる可能性が高いです',
          '違反した場合、不法就労助長罪に問われる可能性があります'
        ]
        checklist = [
          '別の在留資格への変更を検討',
          '業務内容の見直しを検討',
          '専門家に相談することを強く推奨'
        ]
      } else {
        status = 'ng'
        message = '雇用できません'
        details = [
          '単純労働は在留資格の活動範囲外です',
          'この業務に従事させると不法就労助長罪に該当する可能性があります',
          '罰則：3年以下の懲役または300万円以下の罰金'
        ]
        checklist = [
          'この在留資格では当該業務に従事させないでください',
          '別の在留資格を持つ人材を探すことを検討',
          '詳細は専門家に相談'
        ]
      }
    }
    // 留学生
    else if (visaType === 'student') {
      if (workHours === 'full') {
        status = 'ng'
        message = '雇用できません'
        details = [
          '留学生のフルタイム雇用は認められていません',
          '通常期間は週28時間以内が上限です',
          '違反すると本人も企業も処罰対象になります'
        ]
        checklist = [
          '週28時間以内に労働時間を調整',
          '複数のアルバイトを掛け持ちしていないか確認',
          '卒業後の就労を希望する場合は在留資格変更が必要'
        ]
      } else if (workHours === 'vacation') {
        status = 'conditional'
        message = '条件付きで雇用可能'
        hourLimit = 40
        details = [
          '学則で定める長期休業期間中は週40時間まで就労可能',
          '資格外活動許可が必要です（在留カード裏面を確認）',
          '風俗営業関連の業務は禁止'
        ]
        checklist = [
          '在留カード裏面の「資格外活動許可」を確認',
          '学校の長期休業期間の証明を取得',
          '休業期間終了後は週28時間に戻すこと'
        ]
      } else {
        status = 'conditional'
        message = '条件付きで雇用可能'
        hourLimit = 28
        details = [
          '資格外活動許可が必要です（在留カード裏面を確認）',
          '週28時間以内（長期休業期間中は週40時間以内）',
          '風俗営業関連の業務は禁止'
        ]
        checklist = [
          '在留カード裏面の「資格外活動許可」を確認',
          '他のアルバイトとの合計で週28時間を超えないか確認',
          '出勤管理を徹底し、時間超過を防止'
        ]
      }
    }
    // 家族滞在
    else if (visaType === 'dependent') {
      if (workHours === 'full') {
        status = 'ng'
        message = '雇用できません'
        details = [
          '家族滞在は原則週28時間以内',
          'フルタイム雇用は資格外活動許可の範囲外です'
        ]
        checklist = [
          '週28時間以内に労働時間を調整',
          '就労ビザへの変更を検討する場合は専門家に相談'
        ]
      } else {
        status = 'conditional'
        message = '条件付きで雇用可能'
        hourLimit = 28
        details = [
          '資格外活動許可が必要です（在留カード裏面を確認）',
          '週28時間以内',
          '風俗営業関連の業務は禁止'
        ]
        checklist = [
          '在留カード裏面の「資格外活動許可」を確認',
          '扶養者（配偶者等）の在留資格も確認',
          '出勤管理を徹底'
        ]
      }
    }
    // 特定活動（新規追加）
    else if (visaType === 'specific_activity') {
      status = 'conditional'
      message = '指定書の確認が必須です'
      details = [
        '「特定活動」は活動内容が個別に指定されています',
        'パスポートに貼付された「指定書」を必ず確認してください',
        '指定書に記載のない活動は認められません'
      ]
      checklist = [
        'パスポートの「指定書」で許可されている活動を確認',
        '就労の可否・制限時間を指定書で確認',
        '判断が難しい場合は専門家に相談（強く推奨）'
      ]
    }
    // 特定技能
    else if (visaType === 'specified' || visaType === 'specified2') {
      status = 'conditional'
      message = '分野の確認が必要'
      details = [
        '特定技能は16分野に限定されています',
        '在留カードの「特定産業分野」と業務内容が一致するか確認してください',
        '分野外の業務は不法就労となります'
      ]
      checklist = [
        '在留カードに記載の「特定産業分野」を確認',
        '従事させる業務が当該分野に含まれるか確認',
        '登録支援機関との連携状況を確認（1号の場合）'
      ]
    }
    // 技能実習
    else if (visaType === 'trainee') {
      status = 'ng'
      message = '原則雇用できません'
      details = [
        '技能実習生は実習先でのみ就労可能です',
        '他社での雇用は認められていません',
        '違反した場合、実習生・企業双方に罰則があります'
      ]
      checklist = [
        '技能実習生の直接雇用は不可',
        '実習修了後に特定技能への移行を検討可能',
        '詳細は監理団体または専門家に相談'
      ]
    }
    // ワーキングホリデー
    else if (visaType === 'working_holiday') {
      status = 'conditional'
      message = '条件付きで雇用可能'
      details = [
        '同一雇用主のもとで働ける期間に制限がある場合があります',
        '国によって条件が異なるため、在留カードで確認してください',
        '風俗営業関連の業務は禁止'
      ]
      checklist = [
        '在留カードの在留期限を確認',
        '出身国のワーホリ協定内容を確認',
        '在留期限を超えて雇用しないよう注意'
      ]
    }
    // 短期滞在（観光）
    else if (visaType === 'tourist') {
      status = 'ng'
      message = '雇用できません'
      details = [
        '短期滞在では就労は一切認められていません',
        '報酬の有無にかかわらず、労働させると違法です',
        '罰則：不法就労助長罪（3年以下の懲役または300万円以下の罰金）'
      ]
      checklist = [
        '短期滞在者を絶対に働かせないでください',
        '「お手伝い」「研修」名目でも違法です',
        '就労を希望する場合は適切なビザ取得が必要'
      ]
    }

    setResult({ status, message, details, hourLimit, checklist })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'ok': return 'bg-green-100 border-green-500 text-green-800'
      case 'conditional': return 'bg-yellow-100 border-yellow-500 text-yellow-800'
      case 'ng': return 'bg-red-100 border-red-500 text-red-800'
      default: return ''
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ok': return '✅'
      case 'conditional': return '⚠️'
      case 'ng': return '❌'
      default: return ''
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            外国人雇用リスクチェッカー
          </h1>
          <p className="text-slate-300">
            在留資格と業務内容から、雇用の可否を即座に判定
          </p>
          <p className="text-red-400 text-sm mt-2">
            ※不法就労助長罪：3年以下の懲役または300万円以下の罰金
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              📋 在留資格（在留カードで確認）
            </label>
            <select
              className="w-full p-3 border-2 rounded-lg bg-gray-50 focus:border-blue-500 focus:outline-none"
              value={visaType}
              onChange={(e) => { setVisaType(e.target.value); setWorkHours(''); setResult(null); }}
            >
              <option value="">選択してください</option>
              {visaTypes.map(v => (
                <option key={v.value} value={v.value}>{v.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              💼 従事させる業務内容
            </label>
            <select
              className="w-full p-3 border-2 rounded-lg bg-gray-50 focus:border-blue-500 focus:outline-none"
              value={jobType}
              onChange={(e) => { setJobType(e.target.value); setResult(null); }}
            >
              <option value="">選択してください</option>
              {jobTypes.map(j => (
                <option key={j.value} value={j.value}>{j.label}</option>
              ))}
            </select>
          </div>

          {['student', 'dependent'].includes(visaType) && (
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                ⏰ 想定する労働時間 <span className="text-red-500">*必須</span>
              </label>
              <select
                className="w-full p-3 border-2 rounded-lg bg-gray-50 focus:border-blue-500 focus:outline-none"
                value={workHours}
                onChange={(e) => { setWorkHours(e.target.value); setResult(null); }}
              >
                <option value="">選択してください</option>
                {workHoursOptions.map(w => (
                  <option key={w.value} value={w.value}>{w.label}</option>
                ))}
              </select>
              {visaType === 'student' && (
                <p className="text-sm text-gray-500 mt-1">
                  ※長期休業期間＝学則で定める夏休み・冬休み・春休み等
                </p>
              )}
            </div>
          )}

          <button
            onClick={checkEmployment}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-colors text-lg"
          >
            雇用可否を判定する
          </button>

          {result && (
            <div className={`p-6 rounded-xl border-2 ${getStatusColor(result.status)}`}>
              <div className="text-center mb-4">
                <span className="text-4xl">{getStatusIcon(result.status)}</span>
                <h2 className="text-2xl font-bold mt-2">{result.message}</h2>
                {result.hourLimit && (
                  <p className="text-lg mt-1">
                    週 <span className="font-bold text-2xl">{result.hourLimit}</span> 時間まで
                  </p>
                )}
              </div>
              <ul className="space-y-2 mb-4">
                {result.details.map((detail, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              {result.checklist && result.checklist.length > 0 && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-bold text-blue-800 mb-2">📝 確認チェックリスト</h3>
                  <ul className="space-y-2">
                    {result.checklist.map((item, i) => (
                      <li key={i} className="flex items-start text-blue-900">
                        <span className="mr-2">☐</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-6 bg-slate-700/50 rounded-xl p-4 text-slate-300 text-sm">
          <p className="font-semibold text-white mb-2">⚠️ ご注意</p>
          <ul className="space-y-1">
            <li>• この診断は一般的な基準に基づく参考情報です</li>
            <li>• 実際の雇用判断には在留カードの確認が必須です</li>
            <li>• 「条件付き」の場合は必ず専門家にご相談ください</li>
            <li>• 不明な場合は雇用前に必ず専門家にご相談ください</li>
          </ul>
        </div>

        <div className="mt-8 bg-white/10 backdrop-blur rounded-xl p-6 text-center">
          <p className="text-white mb-4">
            外国人雇用でお困りの企業様へ
          </p>
          <a
            href="https://calendly.com/fanvankai/30min"
            className="inline-block bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            行政書士に無料相談する
          </a>
          <p className="text-slate-300 text-sm mt-4">
            まゆは行政書士事務所｜外国人雇用・ビザ申請実績500件以上
          </p>
        </div>

        <footer className="mt-8 text-center text-slate-400 text-sm">
          <p>© 2025 まゆは行政書士事務所</p>
          <p>行政書士 麦生田 勇</p>
        </footer>
      </div>
    </div>
  )
}

export default App
