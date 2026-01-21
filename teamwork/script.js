// Data derived from gane.ttl
const ganeSteps = [
    {
        step: 1,
        label: "주의집중",
        tStrat: "흥미 유발하기, 시범",
        rStrat: "브레인스토밍",
        rStratId: "RStrat_Brainstorming"
    },
    {
        step: 2,
        label: "수업목표 제시",
        tStrat: "학습목표 유지 및 세분화",
        rStrat: "독서목적 명료화",
        rStratId: "RStrat_Purpose"
    },
    {
        step: 3,
        label: "선행학습 상기",
        tStrat: "배경 지식의 활성화와 활용",
        rStrat: "KWL (알고 있는 것 상기)",
        rStratId: "RStrat_KWL"
    },
    {
        step: 4,
        label: "자극 자료 제시",
        tStrat: "기대행동 시범보이기(모델링)",
        rStrat: "텍스트 구조 파악 (원인/결과, 서사 등)",
        rStratId: "RStrat_Structure"
    },
    {
        step: 5,
        label: "학습 안내",
        tStrat: "직접적인 가르침 및 인지적 구조화",
        rStrat: "그래픽 조직자 활용",
        rStratId: "RStrat_GraphicOrganizer"
    },
    {
        step: 6,
        label: "성취수행 유도",
        tStrat: "학습자 참여 권유 및 단서 제공",
        rStrat: "생각 말하기 (Think-aloud)",
        rStratId: "RStrat_ThinkAloud"
    },
    {
        step: 7,
        label: "피드백 제공",
        tStrat: "피드백 주기 및 이해 명료화",
        rStrat: "QAR (질문-답변 관계)",
        rStratId: "RStrat_QAR"
    },
    {
        step: 8,
        label: "수행평가",
        tStrat: "수행 평가 및 높은 단계 거리두기",
        rStrat: "요약기법 적용",
        rStratId: "RStrat_Summary"
    },
    {
        step: 9,
        label: "파지 및 전이 제고",
        tStrat: "연결된 담화 토론 및 지지 줄이기",
        rStrat: "창의적/비판적 읽기",
        rStratId: "RStrat_CreativeReading"
    }
];

// Data derived from readingst.ttl
const readingStrategies = {
    "독서전략 (Reading Strategy)": [
        "배경지식 활성화 (ActivatingPriorKnowledge)",
        "질문 생성 (Questioning)",
        "추론/예측 (Predicting)",
        "모니터링 (Monitoring)",
        "요약/종합 (Summarizing)"
    ],
    "텍스트 구조 (Text Structure)": [
        "서사 (Description)",
        "순서/과정 (Sequence)",
        "원인-결과 (CauseEffect)",
        "비교-대조 (CompareContrast)",
        "문제-해결 (ProblemSolution)"
    ],
    "독서 목적 (Reading Purpose)": [
        "정보 획득 (ForInformation)",
        "설득 이해 (ForPersuasion)",
        "감상 (ForAppreciation)",
        "관계 형성 (ForRelationship)"
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const inputField = document.getElementById('achievement-standard');
    const planContainer = document.getElementById('lesson-plan-container');
    const timeline = document.querySelector('.timeline');
    const topicDisplay = document.getElementById('plan-topic-display');
    const refContainer = document.getElementById('strategy-list');

    // Load Reference Data
    renderReferences();

    generateBtn.addEventListener('click', () => {
        const topic = inputField.value.trim();
        if (!topic) {
            alert("성취기준(주제)을 입력해주세요.");
            return;
        }

        renderLessonPlan(topic);
    });

    function renderLessonPlan(topic) {
        const tbody = document.getElementById('lesson-tbody');
        tbody.innerHTML = ''; // Clear previous
        topicDisplay.textContent = `주제: ${topic}`;
        planContainer.classList.remove('hidden');
        document.querySelector('.strategy-reference').classList.remove('hidden');

        ganeSteps.forEach((stepData) => {
            const tr = document.createElement('tr');

            // Generate detailed activity recommendation
            const activityDetails = generateActivityContext(stepData.step, topic);

            tr.innerHTML = `
                <td style="text-align:center; font-weight:bold;">
                    <div style="font-size:1.1rem; color:#4a90e2;">${stepData.step}단계</div>
                    <div style="margin-top:5px;">${stepData.label}</div>
                </td>
                <td>
                    <span class="strat-name">▶ ${stepData.tStrat}</span>
                    <ul style="font-size:0.9rem; color:#555; padding-left:15px; margin:5px 0;">
                        <li>학생들의 주의를 환기시킵니다.</li>
                        <li>명확한 지시어를 사용합니다.</li>
                    </ul>
                </td>
                <td>
                    <span class="strat-name">▶ ${stepData.rStrat}</span>
                    <div class="strat-desc">
                        학생들은 <b>${stepData.rStrat.split('(')[0]}</b> 전략을 사용하여 능동적으로 참여합니다.
                    </div>
                </td>
                <td class="activity-text">
                    ${activityDetails}
                </td>
            `;
            tbody.appendChild(tr);
        });

        // Scroll to results
        planContainer.scrollIntoView({ behavior: 'smooth' });
    }

    function generateActivityContext(step, topic) {
        // More detailed activity generation
        switch (step) {
            case 1:
                return `
                <strong>[동기 유발 활동]</strong><br>
                교사는 '${topic}'와 관련된 흥미로운 사진이나 짧은 영상을 보여줍니다.<br>
                T: "이 사진을 보니 어떤 생각이 드나요?"<br>
                S: (자유롭게 발표)<br>
                <br>
                <strong>[브레인스토밍]</strong><br>
                '${topic}'라는 단어를 들었을 때 떠오르는 관련 어휘들을 칠판에 마인드맵으로 그립니다.
                `;
            case 2:
                return `
                <strong>[학습 목표 확인]</strong><br>
                칠판에 적힌 학습 목표를 다 같이 큰 소리로 읽습니다.<br>
                "우리는 오늘 '${topic}'에 대해 알아보고, 이를 요약할 수 있다."<br>
                <br>
                <strong>[Q&A]</strong><br>
                교사는 이 목표를 달성하면 무엇이 좋을지 학생들에게 질문하여 목적 의식을 갖게 합니다.
                `;
            case 3:
                return `
                <strong>[KWL 차트 작성 - K단계]</strong><br>
                학생들에게 활동지를 배부합니다.<br>
                K(Know): '${topic}'에 대해 이미 알고 있는 사실을 2~3가지 적어보게 합니다.<br>
                짝과 함께 자신이 적은 내용을 공유합니다.
                `;
            case 4:
                return `
                <strong>[자료 탐색]</strong><br>
                '${topic}' 관련 텍스트(또는 멀티미디어 자료)를 제시합니다.<br>
                <br>
                <strong>[구조 파악 시범]</strong><br>
                교사가 문단의 첫 문장이나 접속사를 통해 글의 구조(원인과 결과, 시간 순서 등)를 파악하는 과정을 소리내어 시범 보입니다(Modeling).
                `;
            case 5:
                return `
                <strong>[Graphic Organizer 활동]</strong><br>
                글의 구조에 맞는 그래픽 조직자(예: 벤 다이어그램, 플로우 차트)를 제공합니다.<br>
                학생들은 텍스트를 읽으며 주요 키워드를 찾아 조직자에 빈칸을 채워 넣습니다.
                `;
            case 6:
                return `
                <strong>[Think-Aloud (소리내어 생각하기)]</strong><br>
                학생들이 짝을 이루어 활동합니다.<br>
                자신이 찾은 중심 내용이나 답을 왜 그렇게 생각했는지 짝에게 설명합니다.<br>
                "나는 이 문장이 중요하다고 생각했어. 왜냐하면..."
                `;
            case 7:
                return `
                <strong>[전체 공유 및 피드백]</strong><br>
                발표를 통해 학생들이 채운 그래픽 조직자의 내용을 확인합니다.<br>
                교사는 학생들이 놓친 부분이나 잘못 이해한 부분(오개념)을 정정해줍니다.<br>
                <strong>[질문 생성]</strong> 학생이 서로에게 텍스트 관련 질문을 던지고 답합니다.
                `;
            case 8:
                return `
                <strong>[요약문 쓰기]</strong><br>
                앞서 작성한 그래픽 조직자를 바탕으로 '${topic}'에 대한 짧은 요약문을 작성합니다.<br>
                (초등 저학년의 경우: 빈칸 채우기 요약 등)
                `;
            case 9:
                return `
                <strong>[심화/적용]</strong><br>
                '${topic}'과 유사한 다른 사례를 찾아보거나, 배운 내용을 실생활에서 어떻게 활용할 수 있을지 이야기 나눕니다.<br>
                예: "집에 가서 가족들에게 오늘 배운 '${topic}' 이야기를 해줍시다."
                `;
            default: return topic;
        }
    }



    function renderReferences() {
        refContainer.innerHTML = '';
        for (const [category, items] of Object.entries(readingStrategies)) {
            const card = document.createElement('div');
            card.className = 'ref-card';

            const title = document.createElement('h4');
            title.textContent = category;
            card.appendChild(title);

            const list = document.createElement('ul');
            items.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                list.appendChild(li);
            });
            card.appendChild(list);

            refContainer.appendChild(card);
        }
    }


    // Print Functionality
    const printBtn = document.getElementById('print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // PDF Download Functionality
    const downloadPdfBtn = document.getElementById('download-pdf-btn');
    if (downloadPdfBtn) {
        downloadPdfBtn.addEventListener('click', () => {
            const element = document.getElementById('printable-area');
            const topic = document.getElementById('plan-topic-display').textContent.replace('주제: ', '').trim() || 'LessonPlan';

            // Options for html2pdf
            const opt = {
                margin: [10, 10, 10, 10], // top, left, bottom, right
                filename: `${topic.replace(/\s+/g, '_')}_LessonPlan.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            html2pdf().set(opt).from(element).save();
        });
    }
});
