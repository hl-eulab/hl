

// Human DePowers - hp_random.js - Elenco delle squalità umane, selezione casuale, fissa per un giorno.

const pod = [
"0", "bad humor", "amateurishness", "amorality", "frailty", "indecision", "unimaginativeness", "clumsiness", "awkwardness", "infidelity", "unhappiness", "callousness", "stinginess", "selfishness", "inattention", "listlessness", "inconsistency", "obtuseness", "self-complacency", "squalor", "coarseness", "implausibility", "tardiness", "dimness", "doubt", "haphazardness", "recklessness", "forgetfulness", "inhospitality", "unscrupulousness", "weariness", "bungling", "provocation", "timidity", "improvidence", "rigidity", "vulgarity", "dishonor", "dependence", "dilettantism", "discord", "confusion", "credulity", "unfriendliness", "ingratitude", "mendacity", "distraction", "indifference", "impracticality", "aimlessness", "tone-deafness", "misery", "fragmentation", "boorishness", "faintheartedness", "coldness", "baseness", "feebleness", "impropriety", "arrogance", "wastefulness", "obliviousness", "estrangement", "vice", "imprecision", "impurity", "meagerness", "shortsightedness", "inexactness", "displeasure", "perturbation", "lifelessness", "dull-wittedness", "gloominess", "self-indulgence", "apathy", "endangerment", "untimeliness", "crudeness", "disjunction", "sorrow", "sterility", "complication", "passivity", "vindictiveness", "blindness", "thoughtlessness", "pettiness", "oversight", "closed-mindedness", "monotony", "cruelty", "turmoil", "stupidity", "narrowness", "dourness", "mercilessness", "turbulence", "arrhythmia", "lethargy", "limitation", "unsociability", "intolerance", "restlessness", "rejection", "faltering", "disinterest", "vagueness", "impulsiveness", "indignity", "blandness", "ineffectiveness", "unfairness", "smallness", "denseness", "slowness", "powerlessness", "insincerity", "tininess", "imbalance", "uselessness", "scatteredness", "illogic", "intemperance", "extravagance", "inaccuracy", "heedlessness", "disorder", "staleness", "disrespect", "ill will", "idleness", "ill-nature", "ponderousness", "dissension", "ugliness", "agitation", "stagnation", "debasement", "indecorum", "hastiness", "impenitence", "corruption", "irrationality", "adversity", "aversion", "obscurity", "discourtesy", "banality", "contempt", "disapproval", "inconclusiveness", "murkiness", "rudeness", "fickleness", "repression", "sloppiness", "injustice", "incompleteness", "irresponsibility", "dissipation", "enmity", "unpreparedness", "surliness", "evasiveness", "fragmentariness", "inexpressiveness", "uncharitableness", "misanthropy", "depravity", "humorlessness", "unsoundness", "bias", "dishonesty", "quarrelsomeness", "obstruction", "partiality", "barrenness", "vanity", "harshness", "incoherence", "immaturity", "unreadiness", "cowardice", "hatred", "misjudgment", "spitefulness", "inauthenticity", "inhumanity", "disunity", "self-aggrandizement", "irrelevance", "sullenness", "negligence", "excess", "division", "insecurity", "bondage", "insignificance", "invalidity", "laziness", "inadaptability", "capitulation", "crudity", "slackness", "disreputability", "wavering", "folly", "truculence", "malevolence", "excitability", "misappraisal", "miserliness", "verbosity", "irresolution", "carelessness", "short-temperedness", "inarticulateness", "superficiality", "ignorance", "mediocrity", "worthlessness", "dastardliness", "negativity", "foolishness", "incomprehension", "parochialism", "clamor", "boredom", "imperfection", "self-loathing", "impiety", "distrust", "bitterness", "artificiality", "ineptitude", "separation", "puniness", "fallacy", "unpunctuality", "nescience", "pessimism", "unawareness", "inequity", "rashness", "inconsideration", "indiscretion", "wickedness", "discontent", "devolution", "gracelessness", "conformity", "shabbiness", "severity", "unpleasantness", "materialism", "unrest", "blameworthiness", "war", "imitativeness", "meddling", "defeatism", "asynchrony", "facelessness", "insensitivity", "fear", "profanity", "senselessness", "unreasonableness", "antipathy", "dejection", "impatience", "mistiming", "tepidness", "malaise", "sophistry", "inelegance", "frustration", "triviality", "stiltedness", "exhaustion", "inconspicuousness", "incompetence", "torpor", "spinelessness", "laxity", "ungainliness", "faithlessness", "unreliability", "inferiority", "inconstancy", "illiberality", "disloyalty", "delay", "hostility", "decline", "irregularity", "decay", "bad taste", "flimsiness", "deceit", "frivolity", "impoliteness", "anxiety", "instability", "neglect", "tactlessness"
];

// Generatore casuale di spotere dell'animo basato sulla data

// get the current date
var today = new Date();

// get the day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
var dayOfWeek = today.getDay();

// check if it's a weekday (Monday to Friday)
// dayOfWeek: 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday
if (dayOfWeek >= 1 && dayOfWeek <= 5) {
    // Crea un "seme" basato sulla data (anno-mese-giorno)
    var year = today.getFullYear();
    var month = today.getMonth() + 1; // +1 perché i mesi partono da 0
    var day = today.getDate();
    
    // Combina anno, mese e giorno in un numero univoco per oggi
    var seed = year * 10000 + month * 100 + day; // es: 20251130
    
    // Usa il seed per generare un indice "casuale" ma consistente per oggi
    // Il modulo (pod.length - 1) assicura che l'indice sia valido per l'array
    var indice = (seed % (pod.length - 1)) + 1;

    document.write("<br><i>Human weakness of the day: <a href='powers_ed.html'>" + pod[indice] + "</a></i>");
}

// end


