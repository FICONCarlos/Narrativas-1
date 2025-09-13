import React from 'react';

// FIX: Moved component definitions before their usage to resolve block-scoped variable errors.
// REUSABLE COMPONENTS
interface SectionProps {
    title: string;
    icon: string;
    children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, icon, children }) => (
    <div className="mb-6">
        <h3 className="text-blue-800 text-xl font-semibold mb-4 flex items-center gap-2.5">
            <span className="text-blue-600">{icon}</span> {title}
        </h3>
        {children}
    </div>
);

interface StepProps {
    title: string;
    text: string;
}

const Step: React.FC<StepProps> = ({ title, text }) => (
    <div className="bg-blue-100 p-4 rounded-lg mb-2.5 border-l-4 border-blue-600">
        <strong className="text-blue-900">{title}</strong> {text}
    </div>
);

interface ActivityCardProps {
    icon: string;
    title: string;
    objective: string;
    gradientClass: string;
    children: React.ReactNode;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ icon, title, objective, gradientClass, children }) => (
    <article className="bg-white mb-8 rounded-2xl overflow-hidden shadow-lg border border-blue-200">
        <header className={`p-6 md:p-8 text-white bg-gradient-to-br ${gradientClass}`}>
            <h2 className="flex items-center flex-wrap gap-4 text-2xl lg:text-3xl font-bold mb-3">
                <span className="text-3xl">{icon}</span>
                <span>{title}</span>
            </h2>
            <div className="flex items-start gap-3 bg-white/20 p-3 rounded-lg text-base">
                <span className="text-xl">🎯</span>
                <span>{objective}</span>
            </div>
        </header>
        <div className="p-6 md:p-8 bg-blue-50/50">
            {children}
        </div>
    </article>
);

// DATA FOR DYNAMIC CONTENT
const activities = [
    {
        icon: '🎤',
        title: 'Actividad 1: Conducir una entrevista narrativa breve',
        objective: 'Practicar la escucha activa para ayudar a una persona a contar su experiencia como una historia con sentido.',
        gradientClass: 'from-blue-600 to-blue-700',
        content: (
            <>
                <Section title="Soporte conceptual" icon="📚">
                    <p>Una entrevista narrativa es una conversación guiada para entender el "arco narrativo": cómo empezó todo (inicio), qué pasó en el camino (desarrollo), los momentos que lo cambiaron todo (clímax) y qué quedó de ello (desenlace). Tu guía de preguntas es un mapa, no una camisa de fuerza.</p>
                </Section>
                <Section title="Guía práctica" icon="🛠️">
                    <Step text="Coordina una videollamada, entrevista en persona o a través de audios de WhatsApp, de 30 min con un/a compañero/a. Decidan roles y ten a mano la guía de entrevista." title="Preparación (10 min):" />
                    <Step text="Crea un ambiente de confianza. Sigue la guía de preguntas de forma natural, permitiendo que la persona hable el 80% del tiempo. Escucha activamente (asiente, usa frases de apoyo) y agradece al final." title="Entrevista (15-20 min):" />
                    <Step text="Ahora es tu turno de ser entrevistado." title="Inviertan Roles:" />
                </Section>
            </>
        ),
    },
    {
        icon: '💡',
        title: 'Actividad 2: Extraer Lecciones Aprendidas de un Caso',
        objective: 'Formular un aprendizaje profundo y útil, que vaya más allá de la descripción de un hecho.',
        gradientClass: 'from-blue-500 to-blue-600',
        content: (
            <>
                <Section title="Soporte Conceptual" icon="📚">
                    <p>Una lección aprendida conecta un resultado con su causa y genera una recomendación. No es un dato ("La participación fue baja"), sino un análisis que responde al "porqué".</p>
                    <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-5 rounded-lg text-center text-xl text-white font-bold my-5 shadow-lg">
                        Resultado + Causa = Lección Aprendida
                    </div>
                </Section>
                <Section title="Guía Práctica" icon="🛠️">
                    <Step text="Usa las notas de la entrevista que realizaste o cualquier texto que describa una experiencia." title='Toma un "caso":' />
                    <Step text="Subraya un resultado importante (positivo o negativo)." title="Identifica un resultado clave:" />
                    <Step text='Para ese resultado, pregúntate "por qué" ocurrió para llegar a la causa raíz.' title='Pregúntate "¿Por qué?":' />
                    <Step text='Redacta la lección con la estructura: "Aprendimos que [RESULTADO] se debe a [CAUSA RAÍZ], por lo tanto, recomendamos [RECOMENDACIÓN]".' title="Aplica la Fórmula:" />
                    <Step text="Repite el proceso hasta tener al menos tres lecciones." title="Repite el proceso" />
                    <div className="bg-sky-50 p-5 rounded-lg border-l-4 border-sky-400 my-5 italic text-blue-900">
                        <strong>Ejemplo:</strong> "Aprendimos que la baja asistencia a los talleres se debió a que el horario era incompatible con las responsabilidades de cuidado de las participantes. Por lo tanto, recomendamos que antes de fijar horarios, se realice una consulta previa con la comunidad."
                    </div>
                </Section>
            </>
        ),
    },
    {
        icon: '🔍',
        title: 'Actividad 3: Identificar momentos clave para documentar',
        objective: 'Entrenar el ojo para reconocer los eventos que son el "esqueleto" de la historia.',
        gradientClass: 'from-sky-500 to-blue-500',
        content: (
            <>
                <Section title="Soporte Conceptual" icon="📚">
                    <p>Un momento clave es un punto de inflexión: un evento que marca un "antes y un después". Son momentos de decisión, crisis, revelación o fundación.</p>
                </Section>
                <Section title="Guía práctica" icon="🛠️">
                    <Step text='Revisa el caso o la entrevista con una mirada de "detective narrativo".' title="Revisa el caso o la entrevista" />
                    <Step text="Presta atención a momentos de crisis, decisiones críticas, revelaciones o eventos fundacionales." title="Busca los puntos de inflexión:" />
                    <Step text="Para cada momento, pregúntate: Si quito este evento, ¿la historia pierde sentido o cambia drásticamente? Si la respuesta es sí, es un momento clave." title='Haz la "prueba del antes y después":' />
                    <Step text="Haz una lista de 3-4 momentos clave y, en una frase, explica por qué es importante cada uno." title="Lista y describe:" />
                    <div className="bg-sky-50 p-5 rounded-lg border-l-4 border-sky-400 my-5 italic text-blue-900">
                        <strong>Ejemplo:</strong><br />
                        Momento clave: "La intervención de Don José en la tercera reunión."<br />
                        ¿Por qué es clave? "Porque su testimonio rompió el silencio inicial, otorgó legitimidad al espacio y modeló la confianza necesaria para que otros participaran."
                    </div>
                </Section>
            </>
        ),
    },
];

const tips = [
    {
        title: 'Muestra, no cuentes',
        content: 'En lugar de decir "La reunión fue tensa", describe la escena: "En la reunión nadie hablaba, las miradas se desviaban al suelo y Juan apretaba los puños debajo de la mesa".',
    },
    {
        title: 'Usa el Arco narrativo como tu esqueleto',
        content: 'Organiza tu texto siguiendo la estructura: presenta el contexto (Inicio), narra el proceso y los desafíos (Desarrollo), destaca el punto de inflexión (Clímax) y cierra con los aprendizajes y el futuro (Desenlace).',
    },
    {
        title: 'Integra el dato en la historia',
        content: 'No presentes los datos en una lista aburrida. Teje los números en el relato para darles fuerza. Ejemplo: "El entusiasmo inicial, que congregó a 50 personas, se enfrentó a un duro golpe cuando en la tercera reunión solo llegaron 15, un 70% menos".',
    },
    {
        title: 'Empieza con un gancho',
        content: 'Inicia tu texto con una cita poderosa de un entrevistado, una pregunta provocadora o la descripción de un momento crítico. Captura la atención del lector desde la primera línea.',
    },
    {
        title: 'Una Idea por párrafo',
        content: 'Mantén tus párrafos enfocados. Cada uno debe desarrollar una sola idea principal. Esto le da claridad y ritmo a la lectura.',
    },
    {
        title: 'Haz la "prueba de la pregunta inquieta"',
        content: 'Una vez que tengas un borrador, léelo y pregúntate: ¿Qué duda queda en el aire? ¿Qué preguntaría un lector curioso en este punto? Esto te ayudará a identificar y rellenar vacíos de información.',
    },
];

// MAIN APP COMPONENT
function App() {
    return (
        <div className="bg-gradient-to-br from-blue-50 to-blue-200 text-slate-800 font-sans leading-relaxed min-h-screen">
            <div className="container max-w-6xl mx-auto p-5 pb-20">
                <header className="text-center py-16 px-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-xl mb-10 text-white">
                    <h1 className="text-4xl lg:text-5xl font-bold mb-2.5 text-shadow">Guía Práctica para la Sistematización Narrativa</h1>
                    <p className="text-blue-100 text-xl mb-5">Curso virtual</p>
                    <p className="text-blue-200 italic text-lg">La sistematización - Transformar experiencias en narrativas que construyen paz y fortalecen comunidades</p>
                </header>

                <main>
                    <section className="bg-white p-8 rounded-xl mb-10 shadow-lg border-2 border-blue-600">
                        <p>Hola a todos. Esta guía está diseñada para que puedan avanzar de manera práctica y a su propio ritmo. El objetivo no es la perfección, sino la práctica: empezar a escuchar, analizar y estructurar las historias que forman sus experiencias.</p>
                    </section>

                    {activities.map((activity, index) => (
                        <ActivityCard key={index} {...activity}>
                            {activity.content}
                        </ActivityCard>
                    ))}
                    
                    <section className="bg-white p-6 md:p-10 rounded-xl mt-10 shadow-lg border-2 border-sky-300">
                        <h2 className="text-blue-600 text-3xl font-bold mb-4 text-center">✍️ De los datos a la historia: Tips para una redacción narrativa</h2>
                        <p className="text-center mb-8 text-blue-700">Objetivo: Plasmar tus hallazgos en un texto coherente, claro y que enganche al lector.</p>
                        <div className="space-y-4">
                            {tips.map((tip, index) => (
                                <div key={index} className="bg-blue-50 p-5 rounded-lg border border-blue-200">
                                    <h4 className="text-blue-800 mb-2 text-lg font-semibold">{tip.title}</h4>
                                    <p className="text-slate-700">{tip.content}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-gradient-to-br from-blue-600 to-blue-900 text-white p-10 rounded-xl mt-10 text-center">
                        <h2 className="text-3xl font-bold mb-5">🪞 Un último consejo: la fuerza del espejo colectivo</h2>
                        <p className="text-lg leading-8 mb-4">Una sistematización narrativa no solo documenta, también devuelve a las comunidades un reflejo de su propia experiencia. Cuando las personas se ven representadas en las historias que cuentas, se reconocen, se valoran y se empoderan.</p>
                        <p className="text-lg leading-8 mb-4">Por eso, siempre que puedas, regresa el documento a quienes te dieron sus testimonios. Pregúntales: "¿Te parece que esta historia refleja lo que vivimos?" Su validación es el sello de calidad más importante que puedes tener.</p>
                        <p className="font-bold text-lg">La sistematización no es solo un documento. Es un espejo colectivo que fortalece la memoria y proyecta el futuro.</p>
                    </section>
                    
                    <section className="bg-gradient-to-br from-sky-500 to-blue-600 text-white p-10 rounded-xl mt-10 text-center">
                        <h2 className="text-3xl font-bold mb-5">🌟 Consejo final</h2>
                        <p className="text-lg leading-8 mb-4">Recuerda: una buena sistematización narrativa no solo documenta lo que pasó, sino que ayuda a entender por qué pasó y qué se puede aprender de ello.</p>
                        <p className="text-lg leading-8 mb-4">La clave está en encontrar el equilibrio entre rigor analítico y calidez humana. Tus lectores deben salir no solo más informados, sino también más inspirados.</p>
                        <p className="text-2xl font-bold">¡Ahora es momento de practicar! 🚀</p>
                    </section>
                </main>
                
                <footer className="bg-gradient-to-br from-blue-900 to-blue-700 text-blue-100 text-center p-5 mt-10 rounded-xl">
                    <p className="text-lg tracking-wider">FICONPAZ © 2025 – Guía Práctica para la Sistematización Narrativa</p>
                </footer>
            </div>
        </div>
    );
}

export default App;
