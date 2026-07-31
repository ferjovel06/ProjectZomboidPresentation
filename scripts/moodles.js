const moodles = [
    {
        image: "assets/images/moodles/Mood_Exhausted.webp",
        title: "Agotamiento",
        category: "Necesidades",
        severity: "media",
        description: "Has gastado demasiada resistencia. Tus ataques hacen menos daño y recuperar energía será cada vez más difícil.",
        solution: [
            "Deja de correr.",
            "Siéntate o descansa.",
            "Reduce el peso que llevas encima."
        ]
    },
    {
        image: "assets/images/moodles/Mood_Hungover.webp",
        title: "Resaca",
        category: "Ánimo",
        severity: "baja",
        description: "Has bebido demasiado alcohol. Tu personaje se siente aturdido y su rendimiento disminuye temporalmente.",
        solution: [
            "Espera a que pase el efecto.",
            "Mantente hidratado.",
            "Evita beber más alcohol."
        ]
    },
    {
        image: "assets/images/moodles/Mood_Ill.webp",
        title: "Enfermedad",
        category: "Salud",
        severity: "alta",
        description: "Tu personaje está enfermo. Puede deberse a comida en mal estado, cadáveres cercanos o una infección.",
        solution: [
            "Descansa en un lugar seguro.",
            "Come y mantente hidratado.",
            "Aléjate de cadáveres o fuentes de infección."
        ]
    },
    {
        image: "assets/images/moodles/Mood_Nauseous.webp",
        title: "Náuseas",
        category: "Salud",
        severity: "media",
        description: "Empiezas a sentirte mal. Es una advertencia de enfermedad, intoxicación o una posible infección.",
        solution: [
            "Evita comida podrida.",
            "Descansa.",
            "Aléjate de cadáveres."
        ]
    },
    {
        image: "assets/images/moodles/Mood_Panicked.webp",
        title: "Pánico",
        category: "Ánimo",
        severity: "media",
        description: "La presencia de zombis aumenta el miedo. Disminuye la precisión con armas y dificulta el combate.",
        solution: [
            "Aléjate de los zombis.",
            "Usa Beta Blockers.",
            "Recupera la calma antes de luchar."
        ]
    },
    {
        image: "assets/images/moodles/Mood_Sleepy.webp",
        title: "Somnolencia",
        category: "Necesidades",
        severity: "media",
        description: "Necesitas dormir. La fatiga afecta tu percepción, velocidad y capacidad para luchar.",
        solution: [
            "Encuentra una cama.",
            "Duerme en un lugar seguro.",
            "Usa vitaminas solo en emergencias."
        ]
    },
    {
        image: "assets/images/moodles/Mood_Stressed.webp",
        title: "Estrés",
        category: "Ánimo",
        severity: "baja",
        description: "Tu nivel de ansiedad está aumentando. Puede afectar el combate y la estabilidad del personaje.",
        solution: [
            "Lee libros.",
            "Fuma si tu personaje es fumador.",
            "Aléjate del peligro."
        ]
    },
    {
        image: "assets/images/moodles/Mood_Zombified.webp",
        title: "Infectado por el virus",
        category: "Salud",
        severity: "alta",
        description: "Has contraído el virus Knox. En el juego base no existe una cura.",
        solution: [
            "Disfruta tus últimos momentos.",
            "Guarda tu equipo en una base.",
            "Empieza a pensar en el siguiente personaje."
        ]
    },
    {
        image: "assets/images/moodles/Status_Bleeding.webp",
        title: "Sangrado",
        category: "Salud",
        severity: "alta",
        description: "Estás perdiendo sangre por una herida abierta. Si no actúas rápido, morirás desangrado.",
        solution: [
            "Venda la herida.",
            "Sutura si es necesario.",
            "Cambia las vendas cuando estén sucias."
        ]
    },
    {
        image: "assets/images/moodles/Status_DifficultyBreathing.webp",
        title: "Dificultad para respirar",
        category: "Salud",
        severity: "alta",
        description: "Tu personaje tiene problemas para respirar, reduciendo su rendimiento físico.",
        solution: [
            "Abandona la zona peligrosa.",
            "Descansa.",
            "Recupérate antes de seguir luchando."
        ]
    },
    {
        image: "assets/images/moodles/Status_HeavyLoad.webp",
        title: "Carga pesada",
        category: "Salud",
        severity: "alta",
        description: "Tu personaje lleva demasiado peso, lo que reduce su movilidad y aumenta el riesgo de lesiones.",
        solution: [
            "Deja caer algunos objetos.",
            "Usa un vehículo para transportar la carga.",
            "Distribuye el peso de manera más equilibrada."
        ]
    },
    {
        image: "assets/images/moodles/Status_Hunger.webp",
        title: "Hambre",
        category: "Necesidades",
        severity: "media",
        description: "Necesitas comer. Conforme aumenta el hambre, disminuyen la fuerza, la recuperación y la capacidad de carga.",
        solution: [
            "Come alimentos.",
            "Prioriza comida cocinada.",
            "Lleva provisiones cuando explores."
        ]
    },
    {
        image: "assets/images/moodles/Status_InjuredMajor.webp",
        title: "Heridas graves",
        category: "Salud",
        severity: "alta",
        description: "Has sufrido lesiones importantes que afectan tu movilidad y capacidad para sobrevivir.",
        solution: [
            "Trata las heridas.",
            "Descansa.",
            "Evita combatir hasta recuperarte."
        ]
    },
    {
        image: "assets/images/moodles/Status_TemperatureHot.webp",
        title: "Calor",
        category: "Clima",
        severity: "media",
        description: "Tu temperatura corporal es demasiado alta. La sed aumenta y puedes agotarte más rápido.",
        solution: [
            "Quítate ropa gruesa.",
            "Busca sombra.",
            "Bebe agua."
        ]
    },
    {
        image: "assets/images/moodles/Status_TemperatureLow.webp",
        title: "Frío",
        category: "Clima",
        severity: "media",
        description: "Tu cuerpo está perdiendo calor. Permanecer así durante mucho tiempo puede ser peligroso.",
        solution: [
            "Abrígate.",
            "Entra en un edificio.",
            "Enciende una fogata."
        ]
    },
    {
        image: "assets/images/moodles/Status_Thirst.webp",
        title: "Sed",
        category: "Necesidades",
        severity: "alta",
        description: "Tu personaje necesita beber agua. La deshidratación reduce el rendimiento y puede ser mortal.",
        solution: [
            "Bebe agua cuanto antes.",
            "Llena tus botellas siempre que puedas.",
            "Hierve el agua si no es potable."
        ]
    },
    {
        image: "assets/images/moodles/Status_Wet.webp",
        title: "Mojado",
        category: "Clima",
        severity: "baja",
        description: "Estar empapado durante mucho tiempo aumenta el riesgo de resfriarte y perder temperatura corporal.",
        solution: [
            "Cámbiate de ropa.",
            "Sécate bajo techo.",
            "Evita permanecer bajo la lluvia."
        ]
    },
    {
        image: "assets/images/moodles/Status_Windchill.webp",
        title: "Baja temperatura",
        category: "Clima",
        severity: "baja",
        description: "La temperatura ambiente es muy baja, lo que puede afectar tu salud y capacidad de supervivencia.",
        solution: [
            "Busca un lugar caliente.",
            "Usa ropa térmica.",
            "Evita exponerte al frío por mucho tiempo."
        ]
    }
];