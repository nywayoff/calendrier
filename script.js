/*
====================================================
        ❤️ 24 JOURS AVEC TOI ❤️

Tu peux modifier absolument tout ici.

Chaque objet correspond à une journée.

Types disponibles :
- poem
- reason
- memory
- song
- riddle
- gift
- final

====================================================
*/

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------

const CONFIG = {

    // Mets ici son prénom
    herName: "Mon amour",

    // Mets ici ton prénom
    yourName: "Ton amoureux",

    // true = les jours s'ouvrent uniquement à leur date (cases verrouillées)
    dateLock: true,

    // Date de début du calendrier
    startDate: "2026-12-01"
};


// --------------------------------------------------
// LES 24 JOURS + 2 CASES SUPPLÉMENTAIRES
// --------------------------------------------------

const days = [
    {
        day: 1,
        type: "full_day",
        icon: "🌙",
        title: "Le début",
        quote: "« Il faut toujours un commencement à tout. » — Lao Tseu",
        image: "jour1.jpg",
        poem: `
Bienvenue sur ton calendrier de l'avent, mon amour.<br>
Si tu es ici, c'est que tu as trouvé le lien secret que je t'ai préparé.<br><br>
Pendant vingt-quatre jours, en plus de tes petites surprises physiques, 
ce site web s'ouvrira jour après jour pour te faire redécouvrir notre histoire.<br>
Chaque case te réserve une citation, un souvenir, une photo, une musique 
et un poème écrit rien que pour toi.<br><br>
Prends le temps de savourer chaque journée, de replonger dans nos souvenirs 
du camping jusqu'à aujourd'hui, et de sourire en pensant à nous.<br><br>
Joyeux début de mois de décembre, mon cœur. Ce n'est que le début... ❤️

        `,
        spotifyTrackId: "1qPbGZqppFwLwcBC1JQ6Vr" // Wonderwall - Oasis
    },
    {
        day: 2,
        type: "full_day",
        icon: "⛺",
        title: "Notre rencontre",
        quote: "« Une vraie rencontre, une rencontre décisive, c’est quelque chose qui ressemble au destin. » — Tahar Ben Jelloun",
        image: "jour2.jpg",
        poem: `
Tout a commencé sur un simple banc en bois,<br>
Une discussion, quelques sourires entre toi et moi.<br>
Des rires qui venaient sans même y penser,<br>
Et ce petit feeling qui commençait à s’installer.<br>
<br>
On profitait de ces moments, simplement,<br>
Sans savoir où tout cela nous mènerait avec le temps.<br>
Même quand les appels venaient nous interrompre parfois,<br>
On retrouvait toujours cette complicité entre toi et moi.<br>
<br>
On ne cherchait rien, on vivait juste l’instant présent,<br>
Sans imaginer qu’il deviendrait si important.<br>
Car ce qui semblait n’être qu’un moment parmi tant d’autres,<br>
Est devenu le début d’une histoire qui est aujourd’hui la nôtre.<br>
<br>
Et quand je repense à ce banc aujourd’hui,<br>
Je me dis que le hasard a plutôt bien fait les choses cette nuit.<br>
A présent je peux te le dire ma chérie,<br>
C’est avec toi que je finirai ma vie.

        `,
        spotifyTrackId: "3w3y8KPTfNeOKPiqUTakBh" // Locked Out Of Heaven - Bruno Mars
    },
    {
        day: 3,
        type: "full_day",
        icon: "🤝",
        title: "Nos retrouvailles",
        quote: "« Les échanges, les retrouvailles, les souvenirs nous rappellent d’où l’on vient et sont indispensables pour savoir où l’on va. » — Guillaume Musso",
        image: "jour3.jpg",
        poem: `
Depuis qu’on s’est quittés, je pensais déjà au jour,<br>
Où l’on pourrait enfin se retrouver à notre tour.<br>
On comptait les jours, avec cette envie grandissante,<br>
En imaginant nos retrouvailles, toujours plus impatientes.<br>
<br>
Je me demandais comment serait ce moment,<br>
Quand je te serrerais dans mes bras directement,<br>
Quand on rirait comme lors de notre dernière soirée,<br>
Ou si tout serait encore mieux que ce qu’on avait imaginé.<br>
<br>
Chaque jour qui passait nous rapprochait un peu plus,<br>
Et cette attente rendait l’envie encore plus forte.<br>
On avait déjà commencé à écrire notre histoire,<br>
Et il ne manquait plus qu’à se revoir pour en écrire la suite.<br>
<br>
Alors en attendant ce fameux jour,<br>
Je gardais cette pensée dans un coin de ma tête :<br>
Bientôt, je pourrai enfin te retrouver,<br>
Et je ne voudrai plus te laisser partir.

        `,
        spotifyTrackId: "2JzZzZUQj3Qff7wapcbKjc" // See You Again - Wiz Khalifa ft. Charlie Puth
    },
    {
        day: 4,
        type: "full_day",
        icon: "🫂",
        title: "Câlins",
        quote: "« Le câlin n’a pas d’heure. Il me tarde de te serrer contre moi. » — Kathleen Keating",
        image: "jour4.jpg",
        poem: `
Il y a ces moments où le temps semble s’arrêter,<br>
Quand dans tes bras, je n’ai plus envie de bouger.<br>
Des câlins parfois longs, parfois un peu plus intenses,<br>
Mais toujours avec cette même sensation de confiance.<br>
<br>
J’aime quand on se rapproche doucement,<br>
Quand nos corps se retrouvent naturellement.<br>
Et même nos pieds qui viennent parfois se toucher,<br>
Comme un petit détail qu’on ne cherche même pas à provoquer.<br>
<br>
Dans ces moments-là, je ne pense plus à rien,<br>
Je profite juste de tes plus beau câlins<br>
Car s’il existe un endroit où je me sens vraiment bien,<br>
C’est dans tes bras, là où j’aimerais rester encore demain.

        `,
        spotifyTrackId: "03H03k1F6t3VqCSPRBtuHk" // A thousand years
    },
    {
        day: 5,
        type: "full_day",
        icon: "🛡️",
        title: "La confiance",
        quote: "« La meilleure preuve d’amour, c’est la confiance. » — Joyce Brothers",
        image: "jour5.jpg",
        poem: `
Avec toi, je peux parler de tout,<br>
Des petites choses comme des sujets un peu plus fous.<br>
Je peux te raconter mes peurs, mes pensées, mes journées,<br>
Sans jamais avoir peur d’être mal jugé.<br>
<br>
Petit à petit, j’ai appris à me dévoiler,<br>
Même quand ce n’est pas toujours facile de tout montrer.<br>
Même en appel, quand je n’aime pas m’afficher,<br>
Avec toi, je sais que je peux simplement rester moi-même, sans me cacher.<br>
<br>
J’aime cette confiance qu’on a construite tous les deux,<br>
Cette façon de pouvoir tout se dire, juste nous deux.<br>
Et si je devais garder une chose de tout ça,<br>
Ce serait de savoir que je peux toujours compter sur toi.
        `,
        spotifyTrackId: "3B5UbSndRz907IZhhmUfLi" // Count On Me - Bruno Mars
    },
    {
        day: 6,
        type: "full_day",
        icon: "✨",
        title: "Ton sourire et ton regard",
        quote: "« La beauté est dans les yeux de celui qui regarde. » — Oscar Wilde",
        image: "jour6.jpg",
        poem: `
Ton sourire est sûrement l’une des choses que je préfère,<br>
Mais tes yeux, eux, ont quelque chose que je ne saurais décrire.<br>
Il suffit que je croise ton regard quelques secondes,<br>
Et j’en oublie presque tout ce qu’il y a autour de nous deux.<br>
<br>
J’aime la façon dont tes yeux brillent quand tu souris,<br>
Et la manière dont ton regard peut changer toute une journée.<br>
Parfois, sans même avoir besoin de parler,<br>
Tes yeux arrivent déjà à tout me raconter.<br>
<br>
Alors oui, ton sourire me fait complètement craquer,<br>
Mais ton regard, lui, sait encore plus me faire fondre.<br>
Je t’aime quand tu perds tes dents en rigolant,<br>
mais je trouve ça tellement marrant!<br>
<br>
Avec ton sourire et tes jolis yeux,<br>
Tu arrives vraiment à me rendre heureux.<br>
Et s’il y a une chose que je veux regarder sans me lasser,<br>
C’est toi, tout simplement, quand tu te mets à me regarder.
        `,
        spotifyTrackId: "7BqBn9nzAq8spo5e7cZ0dJ" // Just The Way You Are - Bruno Mars
    },
    {
        day: 7,
        type: "full_day",
        icon: "🏡",
        title: "Notre premier weekend",
        quote: "« Ce qu’il y a de mieux dans les souvenirs, c’est de les créer. » — Josh Gates",
        image: "jour7.jpg",
        poem: `
Ce week-end restera longtemps dans ma mémoire,<br>
Un petit bout de nous, rempli de rires et d’histoires.<br>
J’ai découvert ton monde, celui qui compte tant pour toi,<br>
Entre tes potes, le rugby, et tous ceux qui étaient là.<br>
<br>
J’ai découvert ton monde, tes amis, ta famille,<br>
Et tous ceux qui, d’une façon ou d’une autre, font partie de ta vie.<br>
Sans parler de ce restaurant qui t’importe tant,<br>
J’ai rarement vu un message aussi important.<br>
<br>
Ensuite direction la fête foraine.<br>
Même si je n’ai pas eu mes churros<br>
Mais que j’y ai juste coincé mes pièces comme un boloss,<br>
Je voulais que ces moments arrivent toutes les semaines<br>
<br>
Et même si tout ça peut sembler n’être que de petits souvenirs,<br>
C’est ce week-end-là que j’ai compris à quel point j’aimais te découvrir.
        `,
        spotifyTrackId: "1y1ZLfGzQ3SmeI7jkZpaxi" // Copine - PLK
    },
    {
        day: 8,
        type: "full_day",
        icon: "🌷",
        title: "Tes petites intentions",
        quote: "« Comme une journée peut être belle quand la gentillesse la touche ! » — George Elliston",
        image: "jour8.jpg",
        poem: `
Je crois que c’est dans tes petits gestes que je vois le plus ton cœur,<br>
Dans ces attentions discrètes qui rendent mes journées meilleures.<br>
Un mot pour me rassurer quand je me mets à douter,<br>
Un compliment au bon moment, juste pour me faire sourire et m’apaiser.<br>
<br>
C’est dans tout ce que tu fais sans même y penser,<br>
Dans ces petites choses que tu prends le temps de préparer.<br>
Un bout de toi dans un cadre, un tee-shirt à porter,<br>
Et toutes ces petites surprises que tu prends plaisir à réaliser.<br>
<br>
Tes calendriers racontent un peu tout ça,<br>
Le temps que tu y consacres, juste pour penser à moi.<br>
Tu les as préparés avec tant de cœur,<br>
Il faut que tu saches que chaque jour j’adore y retrouver ta douceur.
        `,
        spotifyTrackId: "3G5iN5QBqMeXx3uZPy8tgB" // Young Girl
    },
    {
        day: 9,
        type: "full_day",
        icon: "😂",
        title: "Ton humour",
        quote: "« Un jour sans sourire est un jour perdu. » — Charlie Chaplin",
        image: "jour9.jpg",
        poem: `
J’aime ton humour, cette façon que tu as de me faire rire,<br>
Ces petites blagues que tu inventes juste pour voir ma réaction et sourire.<br>
Comme quand tu me fais croire que ta mère veut me parler,<br>
Et qu’en quelques secondes, je commence déjà à me demander ce que j’ai fait.<br>
<br>
Ou toutes ces histoires de boosters Pokémon, sorties de nulle part,<br>
Que tu racontes avec sérieux juste pour voir mon regard.<br>
Tu sais toujours trouver le moyen de me surprendre,<br>
Même quand je devrais me méfier, je continue de te croire et de me faire prendre.<br>
<br>
J’aime ces moments où l’on rit pour presque rien,<br>
Ces petits délires qui, avec toi, font tellement de bien.<br>
Et même si parfois je tombe encore dans tes pièges,<br>
Je sais que notre amour est aussi beau qu’un chocolat chaud sous la neige.
        `,
        spotifyTrackId: "7hCNBVRhHzcsRAv0TQnOzq" // Run Away Baby - Bruno Mars
    },
    {
        day: 10,
        type: "full_day",
        icon: "📞",
        title: "Nos appels",
        quote: "« La distance compte si peu quand quelqu’un compte autant. » — Tom McNeal",
        image: "jour10.jpg",
        poem: `
Je n’ai pas les mots pour nos appels du soir.<br>
Je n’attends que ces moments pour pouvoir te voir,<br>
T’aider à travailler,<br>
Tout en passant notre temps à chanter.<br>
<br>
On parle de tout et de rien,<br>
De ce qu’il se passe au quotidien.<br>
On se pose un tas de questions<br>
Pour avoir toujours plus d’ambitions.<br>
<br>
Et enfin ces moments plus marquants,<br>
Où l’on se découvre lentement.<br>
On se dit des choses très intéressantes<br>
Sans forcément le dire de manières élégantes.<br>
<br>
Puis on finit par s’endormir, sans vraiment se dire bonne nuit,<br>
Pour qu’on commence ensemble la journée qui suit<br>
J’aime ces petits moments qui sont devenus notre quotidien,<br>
Parce qu’au fond, on fondera notre famille et j’en suis certain.
        `,
        spotifyTrackId: "3EIQofQf9NloNNmvg45MFE" // Hey There Delilah - Plain White T’s
    },
    {
        day: 11,
        type: "full_day",
        icon: "👑",
        title: "Ta beauté",
        quote: "« La beauté commence au moment où vous décidez d’être vous-même. » — Coco Chanel",
        image: "jour11.jpg",
        poem: `
J’aime te regarder quand tu prends le temps de te préparer,<br>
J’aime même quand tu fais simple, sans chercher à impressionner.<br>
J’aime tes cheveux quand tu les laisses détachés,<br>
J’aime tes cheveux quand ils sont coiffés décoiffés,<br>
<br>
J’aime ta façon de t’habiller, tes cheveux, ta façon de bouger,<br>
J’aime tous ces petits détails qui me donnent envie de te regarder.<br>
J’aime ta façon d’être, ta manière de t’exprimer,<br>
J’aime toutes ces petites choses que j’ai appris à remarquer.<br>
<br>

J’aime tant de choses que dans ma vie je n’aurai pas le temps de tout citer<br>
J’aime cette beauté qui reste là, même quand tu viens de te réveiller.<br>
J’aime tout ce qui fait que tu es simplement toi,<br>
J’aime te trouver magnifique, chaque fois qu’on se voit.<br>
<br>
J’aime ta beauté dans toutes ses façons d’exister,<br>
J’aime pouvoir te découvrir encore au fil des journées.<br>
J’aime tout simplement la chance que j’ai,<br>
Celle de te voir devenir de plus en plus belle à mes côtés, pour tant d’années
        `,
        spotifyTrackId: "4cluDES4hQEUhmXj6TXkSo" // What Makes You Beautiful - One Direction
    },
    {
        day: 12,
        type: "full_day",
        icon: "🌟",
        title: "Meilleurs moments à deux",
        quote: "« Si je fais des choses pour toi ce n’est pas pour que tu m’aimes, c’est pour que tu saches que je t’aime. » — Mario Benedetti",
        image: "jour12.jpg",
        poem: `
Tous nos moments partagés sont des trésors que je garde précieusement,<br>
Mais tu sais très bien lesquels je préférerais éternellement.<br>
Ceux qui commencent par "nous deux"<br>
Et qui finissent par "amoureux"<br>
<br>
Je ne pourrai pas faire de choix pour élire le plus beau,<br>
Entre notre premier weekend ou encore ce dernier soir au Koukano..<br>
Sans oublier cette journée au TRC conclue par ce beau dîner,<br>
Ainsi que ces semaines de vacances passées à s’embrasser.<br>
<br>
Tous nos meilleurs moments ont un point commun : tu étais avec moi,<br>
Je ne me sens jamais aussi bien que dans tes bras.<br>
J’aime nos souvenirs passés,<br>
Mais j’aime encore plus ceux que l’on n’a pas encore créés.
        `,
        spotifyTrackId: "2VxeLyX666F8uXCJ0dZF8B" // Shallow - Lady Gaga & Bradley Cooper
    },
    {
        day: 13,
        type: "full_day",
        icon: "🧩",
        title: "Notre complicité",
        quote: "« Le secret d’un amour équilibré et véritable se repose souvent sur 4 ingrédients : complicité, respect, dialogue et patience. » — Christ Kibeloh",
        image: "jour13.jpg",
        poem: `
Au fil du temps, notre complicité grandit,<br>
Entre nos délires et tout ce qu’on se dit.<br>
Et même si les autres ne comprennent pas toujours,<br>
C’est notre petit monde, construit avec amour.<br>
<br>
On peut parler de tout sans jamais se lasser,<br>
Passer du sérieux aux bêtises sans même y penser.<br>
On aime se taquiner, se faire réagir,<br>
Et parfois, sans raison, finir par en rire.<br>
<br>
Il suffit d’un regard ou de quelques mots,<br>
Pour qu’on se comprenne sans en dire trop.<br>
On peut être nous-mêmes sans jamais se cacher,<br>
Et parler de tout sans avoir peur d’être jugés.<br>
<br>
Même les moments simples ont quelque chose de différent,<br>
Quand je les partage avec toi, tout devient plus plaisant.<br>
On a nos petites habitudes, nos expressions, nos secrets,<br>
Tous ces petits détails qui font que nous, c’est nous en fait.
        `,
        spotifyTrackId: "0vN5BWVA6VFWS4zWa68y6a" // Falling Forever - Dua Lipa
    },
    {
        day: 14,
        type: "full_day",
        icon: "❤️",
        title: "Les « Je t’aime »",
        quote: "« Le plus grand bonheur après aimer, c’est de confesser son amour. » — Victor Hugo",
        image: "jour14.jpg",
        poem: `
Pour tous ces moments où je suis heureux avec toi, je t’aime,<br>
Pour tous ces souvenirs qu’on construit, je t’aime,<br>
Pour tous ces projets que j’imagine à tes côtés, je t’aime,<br>
Et pour tous ces rêves que je veux réaliser avec toi, je t’aime.<br>
<br>
Quand tu me fais rire sans même le vouloir, je t’aime,<br>
Quand tu me rassures dans les moments de doute, je t’aime,<br>
Quand on parle pendant des heures sans voir le temps passer, je t’aime,<br>
Et même quand je n’ai rien à dire, je t’aime.<br>
<br>
Pour tout ce que tu es et tout ce que tu m’apportes, je t’aime,<br>
Pour cette place que tu as prise dans ma vie, je t’aime,<br>
Pour cette famille qu’un jour j’espère construire avec toi, je t’aime,<br>
Et pour tous les lendemains que j’imagine près de toi, je t’aime.<br>
<br>
Je pourrais te le dire mille fois, je t’aime,<br>
C’est devenu naturel de te dire que je t’aime,<br>
Aujourd’hui, demain et dans toutes les années à venir, je t’aime,<br>
Et tant que tu voudras de moi à tes côtés, je continuerai de te le dire : je t’aime.<br>
        `,
        spotifyTrackId: "0tgVpDi06FyKpA1z0VMD4v" // Perfect - Ed Sheeran
    },
    {
        day: 15,
        type: "full_day",
        icon: "📸",
        title: "Photos mémorables",
        quote: "« Une image est un poème sans mots. » — Horace",
        image: "jour15.jpg",
        poem: `
Quand je regarde nos photos, je repense à ces moments,<br>
À tous ces souvenirs qu’on a créés au fil du temps.<br>
Chaque photo me rappelle un instant avec toi,<br>
Et me fait revivre tout ce bonheur que je ressens près de toi.<br>
<br>
Il y a celles où l’on rit pour un rien,<br>
Celles où l’on ne fait que se tenir la main.<br>
Celles qu’on prend sans vraiment faire exprès,<br>
Mais qui deviennent des souvenirs qu’on veut garder.<br>
<br>
Et même si le temps passe et que les années défileront,<br>
Je sais que d’autres photos à nos côtés s’ajouteront.<br>
Car ce que je préfère, au fond, ce n’est pas la photo en elle-même,<br>
C’est de me rappeler tous ces instants avec celle que j’aime.<br>
<br>
Et quand je regarderai nos photos dans quelques années,<br>
Je serai heureux de voir tout ce qu’on aura partagé.<br>
Parce que derrière chacune d’elles, il y a une partie de notre histoire,<br>
Et encore tant de beaux souvenirs qu’il nous reste à vivre ensemble, j’en suis sûr.
        `,
        spotifyTrackId: "6ToFxXRBtl5TJFEyIoYK3f" // Mirrors - Justin Timberlake
    },
    {
        day: 16,
        type: "full_day",
        icon: "💎",
        title: "Ta sensibilité & maturité",
        quote: "« Rare est le nombre de ceux qui regardent avec leurs propres yeux et qui éprouvent avec leur propre sensibilité. » — Albert Einstein",
        image: "jour16.jpg",
        poem: `
Ta sensibilité est une des choses que j’aime chez toi,<br>
Tu ressens les choses profondément, et ça se voit dans tes choix.<br>
Tu sais écouter, comprendre et être présente,<br>
Et ta façon de faire me touche plus que tu ne le penses.<br>
<br>
Tu as cette maturité qui me surprend parfois,<br>
Cette façon de réfléchir et de voir les choses à ta façon.<br>
Tu sais reconnaître tes torts (un peu) et apprendre de tes erreurs,<br>
Et je trouve ça beau, cette force que tu as dans le cœur.<br>
<br>
Tu sais être forte, même quand ça ne va pas,<br>
Mais tu as aussi le droit de ne pas l’être parfois.<br>
J’admire la personne que tu es et celle que tu deviens,<br>
Et je suis heureux de pouvoir avancer à tes côtés sur ce chemin.
        `,
        spotifyTrackId: "2HdMfuPAVAEzp7nQ58H4t9" // Bikini bottom / PLK
    },
    {
        day: 17,
        type: "full_day",
        icon: "🍀",
        title: "La chance d’être avec toi",
        quote: "« The best thing to hold onto in life is each other. » — Audrey Hepburn",
        image: "jour17.jpg",
        poem: `
Je me rends compte de la chance que j’ai,<br>
D’avoir trouvé quelqu’un comme toi à mes côtés.<br>
Parmi tant de personnes, c’est toi, et ça c’est le destin<br>
Ta présence est un cadeau au quotidien<br>
<br>
Tu rends mes journées plus belles sans même le vouloir,<br>
Et tu me donnes tant de bonheur sans même le savoir.<br>
Je ne sais pas ce que demain nous réservera,<br>
Mais je sais qu’être avec toi est une chance pour moi.<br>
<br>
Je suis fier de la personne que tu es,<br>
Et reconnaissant pour tout ce qu’on peut partager.<br>
Si je pouvais refaire le chemin qui m’a mené jusqu’à toi,<br>
Je le referais, pour avoir encore cette chance-là.
        `,
        spotifyTrackId: "7a86XRg84qjasly9f6bPSD" // Treasure - Bruno Mars
    },
    {
        day: 18,
        type: "full_day",
        icon: "🔑",
        title: "Vivre ensemble",
        quote: "« Aimer, ce n’est pas se regarder l’un l’autre, c’est regarder ensemble dans la même direction. » — Antoine de Saint-Exupéry",
        image: "jour18.jpg",
        poem: `
J’ai hâte de me réveiller chaque matin près de toi,<br>
De commencer mes journées en te serrant dans mes bras.<br>
Partager nos repas, nos soirées et nos journées,<br>
Et tous ces petits moments qu’on finirait par adorer.<br>
<br>
J’ai hâte de construire un petit chez-nous,<br>
Un endroit où l’on se sent bien, où l’on reste nous.<br>
À cuisiner tous les deux, à se raconter nos journées.<br>
C’est avec toi que je peux les partager.<br>
<br>
Je sais qu’il peut y avoir des jours compliqués,<br>
Mais je veux être là pour t’écouter et t’épauler.<br>
Apprendre à vivre ensemble, avancer main dans la main,<br>
Et construire peu à peu notre petit coin de bonheur au quotidien.<br>
<br>
Je ne rêve pas d’une vie parfaite ou sans détour,<br>
Je veux juste te retrouver chez nous, chaque jour.<br>
Et me dire, en te regardant, quand la journée s’achèvera,<br>
Que parmi tous les endroits du monde, ma place est auprès de toi.
        `,
        spotifyTrackId: "7jyIjjJp3HrGEGJyhfNdeg" // Le cœur des hommes - PLK
    },
    {
        day: 19,
        type: "full_day",
        icon: "🌍",
        title: "Voyages",
        quote: "« Voir le monde de ses yeux est mille fois mieux que n’importe quel rêve. » — Ray Bradbury",
        image: "jour19.jpg",
        poem: `
J’ai hâte de découvrir le monde à tes côtés,<br>
De voir tous ces pays dont on a tant parlé.<br>
L’Italie, la Grèce, la Pologne et l’Espagne,<br>
Et tous ces beaux paysages qui nous étonneront.<br>
<br>
J’aimerais voir les îles et leurs plages dorées,<br>
Le Japon et ses merveilles qu’on pourra visiter.<br>
Et traverser les États-Unis, en prenant notre temps,<br>
Tout en créant des souvenirs qu’on gardera longtemps.<br>
<br>
Peu importe la destination ou le chemin à prendre,<br>
Je sais qu’avec toi, chaque voyage sera bon à entreprendre.<br>
Car le plus beau dans tout ça, ce n’est pas où l’on ira,<br>
C’est de découvrir le monde avec toi, juste toi et moi.
        `,
        spotifyTrackId: "7yq4Qj7cqayVTp3FF9CWbm" // Riptide - Vance Joy
    },
    {
        day: 20,
        type: "full_day",
        icon: "🏠",
        title: "Ma famille",
        quote: "« Ohana signifie famille, famille signifie que personne ne doit être abandonné, ni oublié. » — Lilo & Stitch",
        image: "jour20.jpg",
        poem: `
Ma famille est un peu folle, toujours prête à rigoler,<br>
Avec eux, il y a toujours une raison de s’amuser.<br>
Ils parlent fort, font des blagues c’est certain hein,<br>
Mais au fond, c’est leur façon de montrer qu’on est bien.<br>
<br>
Et depuis qu’ils t’ont rencontrée, ils sont ravis,<br>
Ils sont vraiment heureux que tu fasses partie de ma vie.<br>
Pour eux, une belle-fille comme toi, il n’y a pas mieux,<br>
Et je crois bien que ta présence les rend encore plus heureux.<br>
<br>
Te voir auprès des miens me remplit de bonheur,<br>
Mais il me tarde de te présenter à ma sœur.<br>
Tu les as déjà vus, et ils t’ont adorée,<br>
La prochaine fois chez moi, tu n’auras pas besoin d’appréhender !
        `,
        spotifyTrackId: "1HNkqx9Ahdgi1Ixy2xkKkL" // Photograph - Ed Sheeran
    },
    {
        day: 21,
        type: "full_day",
        icon: "👨‍👩‍👧",
        title: "Notre future famille",
        quote: "« J’ai besoin de 3 femmes dans ma vie : celle qui me dira 'je suis fière de toi mon fils', celle qui dit 'je suis fière de toi chéri' et celle qui dit 'je suis fière de toi papa'. » — Kilian",
        image: "jour21.jpg",
        poem: `
J’imagine parfois notre famille dans quelques années,<br>
Avec trois petits bouts qui viendront tout changer.<br>
Nos jumeaux et notre petite fille adorée,<br>
Trois enfants à aimer et à voir grandir à nos côtés.<br>
<br>
J’imagine leurs rires qui rempliront la maison,<br>
Les jouets un peu partout et leurs chansons.<br>
Les câlins et histoires du soir et les réveils du matin,<br>
Et tous ces petits moments qui feront notre quotidien.<br>
<br>
Mais quand j’imagine tout ça, il y a surtout une chose,<br>
C’est de te voir à mes côtés, toi qui rends ma vie si belle.<br>
De pouvoir t’appeler ma femme et de te voir devenir maman,<br>
Et de vous aimer tous les quatre, chaque jour un peu plus qu’avant.<br>
<br>
Je sais que ce ne sera pas toujours facile tous les jours,<br>
Mais je veux vivre tout ça avec toi, mon amour.<br>
Je veux construire cette famille et la voir grandir avec toi,<br>
Car la femme de ma vie et la maman de nos enfants, ce sera toi.
        `,
        spotifyTrackId: "2tJulUYLDKOg9XrtVkMgcJ" // Grenade - Bruno Mars
    },
    {
        day: 22,
        type: "full_day",
        icon: "💍",
        title: "Mariage",
        quote: "« Le mariage est et restera le voyage le plus important que l’homme puisse entreprendre. » — Søren Kierkegaard",
        image: "jour22.jpg",
        poem: `
Avant de parler mariage et de nous dire oui,<br>
Il y aura cette promesse, ce premier pas dans notre vie.<br>
Puis viendront les fiançailles, un engagement de plus,<br>
Le début d’un beau projet, celui de notre avenir à deux.<br>
<br>
Le jour où je choisirai l’alliance que je te donnerai,<br>
Je prendrai tout mon temps, car je voudrai bien la trouver.<br>
Je la choisirai avec le plus grand soin, la plus grande intention,<br>
Car elle représentera mon amour et toutes mes promesses à ton attention.<br>
<br>
Ce ne sera pas juste un bijou à porter à ton doigt,<br>
Mais le symbole de tout ce que je veux construire avec toi.<br>
Et le jour où devant tous, je pourrai t’appeler ma femme,<br>
Je saurai que c’est avec toi que je veux partager ma vie et mon âme.<br>
<br>
De la promesse aux fiançailles, jusqu’à notre mariage,<br>
Je veux avancer avec toi, et t’aimer à chaque page.<br>
L’idée de m’engager pour toujours avec toi est une évidence.<br>
Entreprendre ce grand voyage à tes côtés sera le plus bel acte de mon existence.
        `,
        spotifyTrackId: "6SKwQghsR8AISlxhcwyA9R" // Marry You - Bruno Mars
    },
    {
        day: 23,
        type: "full_day",
        icon: "📖",
        title: "L’histoire continue",
        quote: "« La vie est un voyage, pas une destination. » — Ralph Waldo Emerson",
        image: "jour23.jpg",
        poem: `
En attendant l’été, on se verra dès qu’on le pourra,<br>
Je compterai chaque seconde qu’il nous restera.<br>
Puis deux mois à travailler à deux,<br>
Partager notre quotidien d’amoureux<br>
<br>
Et si tout se passe bien, comme j’y crois au fond de moi,<br>
Je viendrai m’installer près de chez toi.<br>
Pour ne plus devoir compter les jours avant de se retrouver,<br>
Et pouvoir te voir plus souvent, sans toujours devoir tout organiser.<br>
<br>
Je sais qu’on a encore plein de choses à construire,<br>
Des étapes à franchir et des souvenirs à vivre.<br>
Mais ce qui me rend heureux, c’est de savoir qu’on avance,<br>
Et que chaque jour nous rapproche un peu plus de notre chance.<br>
<br>
Notre histoire continue, et j’ai hâte de voir la suite,<br>
De faire encore tant de choses avec toi, sans jamais aller trop vite.<br>
Car peu importe le temps qu’il faudra pour se rapprocher,<br>
Je veux continuer à écrire cette histoire à tes côtés.<br>
Notre histoire ne fait que commencer !
        `,
        spotifyTrackId: "0nJW01T7XtvILxQgC5J7Wh" // When I Was Your Man - Bruno Mars
    },
    {
        day: 24,
        type: "full_day",
        icon: "🎄",
        title: "Déclaration d’amour",
        quote: "« Je t’aime parce que tout l’univers a conspiré à me faire arriver jusqu’à toi. » — Paulo Coelho, L’Alchimiste",
        image: "jour24.jpg",
        poem: `
<b>E</b>n entrant dans ma vie, tu m’as rendu plus que heureux,<br>
<b>D</b>ans tes bras, j’ai trouvé un endroit où je me sens mieux.<br>
<b>E</b>t chaque jour, tu me donnes plein de raisons de sourire,<br>
<b>N</b>aturellement, c’est avec toi que je vois mon avenir.<br>
<br>
<b>J</b>e veux être celui sur qui tu pourras toujours compter,<br>
<b>E</b>t celui qui fera tout pour te voir heureuse et t’admirer.<br>
<br>
<b>T</b>ous mes rêves d’avenir ont une place pour toi,<br>
<br>
<b>A</b>vec toi, je veux découvrir le monde et ses merveilles,<br>
<b>I</b>maginer notre maison, nos enfants et nos réveils.<br>
<b>M</b>ême les moments simples, je veux les vivre à tes côtés.<br>
<b>E</b>t même après mille vies, c’est bel et bien toi que je voudrais retrouver !
        `,
        spotifyTrackId: "5HEtuK03ygUzqca6yfgOYZ" // Lettre à une femme - Ninho
    },
{
        id: "enigme",
        day: 24,
        unlockDay: 24,
        type: "riddle",
        icon: "🧩",
        title: "ÉNIGME",
        poem: `
            <div style="text-align: center; max-width: 440px; margin: 0 auto;">
                <p style="color: var(--gold); font-weight: 600; font-size: 17px; margin-bottom: 8px;">
                    🔐 Casse-tête du Coffre Secret
                </p>
                <p style="font-size: 13px; color: var(--muted); margin-bottom: 18px;">
                    Trouve le code à 4 chiffres pour ouvrir la case <strong>SURPRISE</strong>.<br>
                </p>

                <div style="display: flex; flex-direction: column; gap: 12px; text-align: left; font-size: 14px;">
                    <div style="display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.04); padding: 10px 12px; border-radius: 12px; border: 1px solid var(--border);">
                        <strong style="letter-spacing: 4px; color: var(--gold); font-size: 16px; min-width: 82px;">4 9 7 6</strong>
                        <span>Aucun chiffre n’est bon.</span>
                    </div>

                    <div style="display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.04); padding: 10px 12px; border-radius: 12px; border: 1px solid var(--border);">
                        <strong style="letter-spacing: 4px; color: var(--gold); font-size: 16px; min-width: 82px;">2 0 9 5</strong>
                        <span>Deux chiffres sont bons : <strong>un seul est bien placé</strong>, l’autre est mal placé.</span>
                    </div>

                    <div style="display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.04); padding: 10px 12px; border-radius: 12px; border: 1px solid var(--border);">
                        <strong style="letter-spacing: 4px; color: var(--gold); font-size: 16px; min-width: 82px;">2 5 3 4</strong>
                        <span>Deux chiffres sont bons : <strong>un seul est bien placé</strong>, l’autre est mal placé.</span>
                    </div>

                    <div style="display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.04); padding: 10px 12px; border-radius: 12px; border: 1px solid var(--border);">
                        <strong style="letter-spacing: 4px; color: var(--gold); font-size: 16px; min-width: 82px;">7 2 5 8</strong>
                        <span>Deux chiffres sont bons : <strong>un seul est bien placé</strong>, l’autre est mal placé.</span>
                    </div>

                    <div style="display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.04); padding: 10px 12px; border-radius: 12px; border: 1px solid var(--border);">
                        <strong style="letter-spacing: 4px; color: var(--gold); font-size: 16px; min-width: 82px;">4 9 2 0</strong>
                        <span>Deux chiffres sont bons et <strong>tous deux mal placés</strong>.</span>
                    </div>
                </div>
            </div>
        `
    },
    {
        id: "surprise",
        day: 24,
        unlockDay: 24,
        type: "surprise",
        icon: "🎬",
        title: "SURPRISE",
        passcode: "2308",
        videoFile: "video.mp4"
    }
];


// --------------------------------------------------
// CRÉATION DU CALENDRIER
// --------------------------------------------------

const calendar = document.getElementById("calendar");

days.forEach(day => {

    const card = document.createElement("div");

    card.className = "day";

    const isExtra = day.id === "enigme" || day.id === "surprise";
    const locked = isLocked(day.unlockDay || day.day);

    if (isExtra) {
        card.classList.add("day-special");
    }

    if (locked) {
        card.classList.add("day-locked");
    }

    const formattedDay = isExtra ? "★" : day.day.toString().padStart(2, '0');

    card.innerHTML = `
        <div class="day-number">${locked ? "?" : formattedDay}</div>
        <div class="day-icon">${locked ? "❓" : day.icon}</div>
        <div class="day-title">
            ${locked ? "???" : day.title}
        </div>

        ${locked ? `<div class="lock">🔒</div>` : ""}
    `;

    if (!locked) {
        card.addEventListener("click", () => openDay(day));
    }

    calendar.appendChild(card);
});


// --------------------------------------------------
// VERROUILLAGE PAR DATE
// --------------------------------------------------

function isLocked(dayNumber) {

    if (!CONFIG.dateLock) {
        return false;
    }

    const start = new Date(CONFIG.startDate + "T00:00:00");

    const unlockDate = new Date(start);
    unlockDate.setDate(start.getDate() + dayNumber - 1);

    const now = new Date();

    return now < unlockDate;
}


// --------------------------------------------------
// MODALE
// --------------------------------------------------

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

const modalDay = document.getElementById("modalDay");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");

// --------------------------------------------------
// MODALE D'AFFICHAGE
// --------------------------------------------------

function openDay(day) {
    const isExtra = day.id === "enigme" || day.id === "surprise";
    modalDay.textContent = isExtra ? "BONUS" : `JOUR ${day.day}`;
    modalTitle.textContent = day.title;

    // --- GESTION DU CODE SECRET (Case SURPRISE) ---
    if (day.passcode) {
        modalBody.innerHTML = `
            <div class="passcode-container" style="text-align: center; padding: 10px 0;">
                <p style="margin-bottom: 15px; color: var(--gold); font-size: 17px;">
                    🔑 Entre le code trouvé grâce à l'énigme :
                </p>
                <input type="password" id="secretCodeInput" placeholder="Code secret..." style="padding: 12px 20px; font-size: 16px; border-radius: 20px; border: 1px solid var(--border); background: rgba(255,255,255,0.08); color: var(--text); text-align: center; width: 220px; outline: none;" />
                <br>
                <button id="submitCodeBtn" style="margin-top: 15px; padding: 12px 28px; border-radius: 20px; border: none; background: var(--gold); color: #000; font-weight: 600; cursor: pointer; transition: transform 0.2s;">
                    Déverrouiller ❤️
                </button>
                <p id="passcodeError" style="color: #ff6b6b; margin-top: 15px; font-size: 14px; display: none;">
                    Code incorrect mon amour, réessaie ! 🙈
                </p>
            </div>
        `;

        modal.classList.add("active");
        document.body.style.overflow = "hidden";

        const checkCode = () => {
            const inputVal = document.getElementById("secretCodeInput").value.trim();
            if (inputVal === day.passcode) {
                renderContent(day, true);
            } else {
                document.getElementById("passcodeError").style.display = "block";
            }
        };

        document.getElementById("submitCodeBtn").onclick = checkCode;
        document.getElementById("secretCodeInput").onkeydown = (e) => {
            if (e.key === "Enter") checkCode();
        };

        return;
    }

    // --- AFFICHAGE CLASSIQUE ---
    renderContent(day, false);
}

// Fonction interne pour construire le HTML de la modale
function renderContent(day, isUnlockedBonus = false) {
    let body = "";

    // 1. Citation
    if (day.quote) {
        body += `<div class="quote-day" style="font-style: italic; color: var(--gold); margin-bottom: 20px; font-size: 18px; text-align: center;">${day.quote}</div>`;
    }

    // 2. Image classique (uniquement si pas une surprise vidéo débloquée)
    if (!isUnlockedBonus && day.image) {
        body += `<img src="${day.image}" alt="Souvenir Jour ${day.day}" class="memory-photo" style="max-width: 100%; border-radius: 12px; margin-bottom: 20px;" />`;
    }

    // 3. Poème / Énigme
    if (day.poem) {
        body += `<div class="poem" style="margin-bottom: 25px; text-align: center;">${day.poem}</div>`;
    } else if (day.content) {
        body += `<div class="message" style="margin-bottom: 25px; text-align: center;">${day.content}</div>`;
    }

    // 4. Vidéo MP4 locale (seule dans la case SURPRISE après validation du code)
    if (isUnlockedBonus && day.videoFile) {
        body += `
            <div class="video-container" style="margin-top: 10px; border-radius: 16px; overflow: hidden;">
                <video controls autoplay playsinline preload="metadata" style="width: 100%; max-height: 450px; border-radius: 16px; background: #000;">
                    <source src="${day.videoFile}" type="video/mp4">
                    Ton navigateur ne supporte pas la lecture de vidéos.
                </video>
            </div>
        `;
    }

    // 5. Player Spotify
    if (day.spotifyTrackId) {
        body += `
            <div class="spotify-container" style="margin-top: 20px;">
                <iframe 
                    style="border-radius:12px" 
                    src="https://open.spotify.com/embed/track/${day.spotifyTrackId}?utm_source=generator" 
                    width="100%" 
                    height="152" 
                    frameBorder="0" 
                    allowfullscreen="" 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                    loading="lazy">
                </iframe>
            </div>
        `;
    }

    modalBody.innerHTML = body;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function close() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}

closeModal.addEventListener("click", close);

document.querySelector(".modal-overlay").addEventListener("click", close);

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        close();
    }

});


// --------------------------------------------------
// PERSONNALISATION DU PRÉNOM
// --------------------------------------------------

document.querySelector(".intro").innerHTML =
    `24 petites attentions, 24 souvenirs,<br>
     24 raisons de te rappeler à quel point tu comptes pour moi.`;


// --------------------------------------------------
// PETIT EFFET SUR LE TITRE
// --------------------------------------------------

setTimeout(() => {

    document.querySelector(".hero-content").style.opacity = "1";

}, 200);