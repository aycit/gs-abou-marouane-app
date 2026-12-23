(() => {
  "use strict";

  const STORAGE_KEY = "school-payments-ui";
  const SUPABASE_URL = "https://ehxqfbufrtintjvjthjn.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_yVvLS4iiamI5MWgnjkn-Bw_ajP3Fa9g";
  const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  const localNow = new Date();
  const TODAY = new Date(localNow.getTime() - localNow.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const MONTH = TODAY.slice(0, 7);
  const copy = {
    fr: {
      school: "G.S ABOU MAROUANE", schoolSub: "Pour le bon futur", system: "ESPACE DE GESTION", welcome: "Bienvenue dans votre espace", hero: "Une gestion claire. Une école sereine.", heroText: "Suivez les paiements, accompagnez les familles et gardez vos documents à portée de main.", powered: "Conçu pour simplifier le quotidien de votre établissement.",
      loginTitle: "Connexion à l’espace", loginDesc: "Saisissez vos identifiants personnels.", role: "Profil", management: "Direction", teacher: "Enseignant", enter: "Accéder à l’espace", loginTip: "Accès local à l’établissement. Direction : gestion complète. Enseignant : consultation.",
      dashboard: "Tableau de bord", students: "Élèves & classes", payments: "Paiements", expenses: "Dépenses", reports: "Rapports financiers", archive: "Archives", overview: "VUE D’ENSEMBLE", logOut: "Se déconnecter", manager: "Direction", staff: "Personnel enseignant", managementView: "Accès complet", teacherView: "Consultation seule",
      schoolDay: "JOURNÉE SCOLAIRE", dashboardTitle: "Bonjour", dashboardSub: "Voici le résumé de l’activité financière de votre établissement.", addPayment: "Enregistrer un paiement", addStudent: "Ajouter un élève", daily: "Encaissements du jour", monthly: "Encaissements du mois", outstanding: "Montant à recouvrer", lateStudents: "Élèves en retard", fromPayments: "À partir des paiements enregistrés", allClasses: "Toutes les classes", uniqueStudents: "élèves concernés", pastDue: "échéance dépassée", quickActions: "Actions rapides", getStarted: "Gérez les opérations courantes", studentDirectory: "Répertoire des élèves", paymentHistory: "Historique des paiements", archiveDocs: "Documents archivés", recentPayments: "Derniers paiements", seeAll: "Tout voir", noPayments: "Aucun paiement enregistré pour le moment.", lateList: "Échéances dépassées", noLate: "Aucun élève en retard. Tout est à jour !", overviewBalance: "Soldes dus par élève",
      directoryTitle: "Élèves & classes", directorySub: "Gérez les inscriptions, les classes et les soldes de scolarité.", manageClasses: "Gérer les classes", searchStudent: "Rechercher un élève…", classFilter: "Toutes les classes", student: "Élève", class: "Classe", guardian: "Responsable", phone: "Téléphone", fee: "Frais mensuels", transportFee: "Frais de transport", paid: "Payé", due: "Reste dû", status: "Statut", actions: "Actions", edit: "Modifier", details: "Dossier", address: "Adresse du domicile", massar: "N° Massar", monthlyTotal: "Total dû ce mois", paymentHistory: "Historique des paiements", noStudents: "Aucun élève trouvé.", late: "En retard", owing: "À payer", settled: "À jour", addClass: "Ajouter une classe", editClass: "Modifier la classe", className: "Nom de la classe", classTeacher: "Enseignant référent", noClasses: "Aucune classe enregistrée.", remove: "Supprimer",
      paymentTitle: "Paiements", paymentSub: "Consultez les encaissements et retrouvez une transaction.", searchPayment: "Rechercher par élève ou référence…", allMethods: "Tous les modes", date: "Date", amount: "Montant", method: "Mode", reference: "Référence", note: "Note", receipt: "Reçu", cash: "Espèces", bank: "Virement", cheque: "Chèque", noHistory: "Aucun paiement ne correspond à votre recherche.", print: "Imprimer", receivedFrom: "Reçu de", receiptTitle: "REÇU DE PAIEMENT", receiptNo: "N° du reçu", issuedOn: "Date d’émission", signature: "Signature et cachet", purpose: "Objet", balanceAfter: "Solde restant après paiement", amountWords: "Montant en toutes lettres", tuition: "Scolarité", advance: "Avance",
      expensesTitle: "Dépenses", expensesSub: "Enregistrez et suivez les dépenses de l’établissement.", addExpense: "Ajouter une dépense", expense: "Dépense", description: "Description", expenseCategory: "Catégorie", staffSalaries: "Salaires du personnel", utilities: "Électricité / eau", maintenance: "Entretien", supplies: "Achats et fournitures", other: "Autre", recordedBy: "Enregistré par", noExpenses: "Aucune dépense enregistrée.", expenseSaved: "Dépense enregistrée.", expenseUpdated: "Dépense modifiée.",
      reportsTitle: "Rapports financiers", reportsSub: "Analysez les encaissements et les dépenses par période.", fromDate: "Date de début", toDate: "Date de fin", todayPreset: "Aujourd’hui", weekPreset: "Cette semaine", monthPreset: "Ce mois", allTime: "Depuis le début", periodSummary: "Résumé de la période", allTimeSummary: "Résumé général", collected: "Total encaissé", totalExpenses: "Total des dépenses", cashBalance: "Solde de caisse", advances: "Avances reçues", methodBreakdown: "Répartition par mode", paymentsInPeriod: "Paiements de la période", expensesInPeriod: "Dépenses de la période", filterStudent: "Tous les élèves", filterClass: "Toutes les classes", exportReport: "Exporter CSV", printReport: "Imprimer le rapport", noTransactions: "Aucune opération sur cette période.", cashOnlyExplanation: "Les avances sont incluses dans les encaissements et présentées séparément.",
      archiveTitle: "Archives", archiveSub: "Retrouvez facilement les documents administratifs enregistrés.", addDocument: "Ajouter un document", searchArchive: "Rechercher un document, un élève…", allCategories: "Toutes les catégories", document: "Document", category: "Catégorie", studentOptional: "Élève (facultatif)", noArchive: "Aucun document trouvé.", fileName: "Nom du fichier", fileHint: "En démo, le nom du fichier est conservé localement (le contenu n’est pas téléversé).", contract: "Contrat", certificate: "Certificat", other: "Autre", medical: "Médical", registration: "Inscription",
      newStudent: "Nouvel élève", editStudent: "Modifier l’élève", studentName: "Nom complet", guardianName: "Nom du responsable", monthlyFee: "Frais mensuels (MAD)", dueDate: "Date limite de paiement", studentNote: "Note", required: "Obligatoire", chooseClass: "Choisir une classe", newPayment: "Nouveau paiement", paymentFor: "Élève", paymentDate: "Date du paiement", paymentAmount: "Montant (MAD)", paymentMethod: "Mode de paiement", paymentNote: "Note (facultatif)", remaining: "Solde restant", newDocument: "Nouveau document", title: "Titre", documentDate: "Date du document", selectFile: "Choisir un fichier", save: "Enregistrer", cancel: "Annuler", confirmDelete: "Confirmer la suppression ?", deleted: "Élément supprimé.", saved: "Modifications enregistrées.", registered: "Paiement enregistré.", documentSaved: "Document ajouté aux archives.", paymentExceeds: "Le montant ne peut pas dépasser le solde restant.", noClassError: "Créez une classe avant d’ajouter un élève.", noStudentError: "Ajoutez un élève avant d’enregistrer un paiement.", chooseStudent: "Choisir un élève", today: "Aujourd’hui", language: "العربية", page: "PAGE", teacherReadOnly: "Mode consultation : seules la recherche et la consultation des informations sont disponibles."
    },
    ar: {
      school: "G.S ABOU MAROUANE", schoolSub: "Pour le bon futur", system: "فضاء الإدارة", welcome: "مرحباً بكم في فضائكم", hero: "إدارة واضحة. مدرسة مطمئنة.", heroText: "تابعوا الأداءات، وواكبوا الأسر، واحتفظوا بوثائقكم في متناول اليد.", powered: "صُمم لتبسيط الحياة اليومية لمؤسستكم.",
      loginTitle: "تسجيل الدخول إلى الفضاء", loginDesc: "أدخلوا بيانات الدخول الشخصية.", role: "الصفة", management: "الإدارة", teacher: "الأستاذ", enter: "الدخول إلى الفضاء", loginTip: "ولوج محلي للمؤسسة. الإدارة: تدبير كامل. الأستاذ: الاطلاع.",
      dashboard: "لوحة القيادة", students: "التلاميذ والأقسام", payments: "الأداءات", expenses: "المصاريف", reports: "التقارير المالية", archive: "الأرشيف", overview: "نظرة عامة", logOut: "تسجيل الخروج", manager: "الإدارة", staff: "الطاقم التربوي", managementView: "صلاحية كاملة", teacherView: "للاطلاع فقط",
      schoolDay: "اليوم الدراسي", dashboardTitle: "مرحباً", dashboardSub: "إليكم ملخص النشاط المالي للمؤسسة.", addPayment: "تسجيل أداء", addStudent: "إضافة تلميذ", daily: "مداخيل اليوم", monthly: "مداخيل الشهر", outstanding: "المبالغ المتبقية", lateStudents: "التلاميذ المتأخرون", fromPayments: "حسب الأداءات المسجلة", allClasses: "جميع الأقسام", uniqueStudents: "تلاميذ معنيون", pastDue: "تجاوزوا تاريخ الاستحقاق", quickActions: "إجراءات سريعة", getStarted: "تدبير العمليات اليومية", studentDirectory: "لائحة التلاميذ", paymentHistory: "سجل الأداءات", archiveDocs: "الوثائق المؤرشفة", recentPayments: "آخر الأداءات", seeAll: "عرض الكل", noPayments: "لا توجد أداءات مسجلة حالياً.", lateList: "المتأخرون عن الأداء", noLate: "لا يوجد تلاميذ متأخرون. كل شيء محين!", overviewBalance: "المبالغ المتبقية حسب التلميذ",
      directoryTitle: "التلاميذ والأقسام", directorySub: "تدبير التسجيلات والأقسام والمبالغ المدرسية.", manageClasses: "تدبير الأقسام", searchStudent: "البحث عن تلميذ…", classFilter: "جميع الأقسام", student: "التلميذ", class: "القسم", guardian: "ولي الأمر", phone: "الهاتف", fee: "الواجب الشهري", transportFee: "واجب النقل", paid: "المؤدى", due: "المتبقي", status: "الحالة", actions: "إجراءات", edit: "تعديل", details: "الملف", address: "عنوان السكن", massar: "رقم مسار", monthlyTotal: "مجموع المستحق لهذا الشهر", paymentHistory: "سجل الأداءات", noStudents: "لم يتم العثور على تلاميذ.", late: "متأخر", owing: "غير مؤدى", settled: "مؤدى", addClass: "إضافة قسم", editClass: "تعديل القسم", className: "اسم القسم", classTeacher: "الأستاذ المسؤول", noClasses: "لا توجد أقسام مسجلة.", remove: "حذف",
      paymentTitle: "الأداءات", paymentSub: "اطلعوا على المداخيل وابحثوا عن معاملة.", searchPayment: "البحث باسم التلميذ أو المرجع…", allMethods: "جميع وسائل الأداء", date: "التاريخ", amount: "المبلغ", method: "الوسيلة", reference: "المرجع", note: "ملاحظة", receipt: "وصل", cash: "نقداً", bank: "تحويل بنكي", cheque: "شيك", noHistory: "لا توجد أداءات مطابقة للبحث.", print: "طباعة", receivedFrom: "استلمنا من", receiptTitle: "وصل أداء", receiptNo: "رقم الوصل", issuedOn: "تاريخ الإصدار", signature: "التوقيع والخاتم", purpose: "الغرض", balanceAfter: "الرصيد المتبقي بعد الأداء", amountWords: "المبلغ كتابة", tuition: "التمدرس", advance: "تسبيق",
      expensesTitle: "المصاريف", expensesSub: "تسجيل وتتبع مصاريف المؤسسة.", addExpense: "إضافة مصروف", expense: "مصروف", description: "الوصف", expenseCategory: "الفئة", staffSalaries: "أجور الموظفين", utilities: "الكهرباء والماء", maintenance: "الصيانة", supplies: "المشتريات واللوازم", other: "أخرى", recordedBy: "سجله", noExpenses: "لا توجد مصاريف مسجلة.", expenseSaved: "تم تسجيل المصروف.", expenseUpdated: "تم تعديل المصروف.",
      reportsTitle: "التقارير المالية", reportsSub: "تحليل المداخيل والمصاريف حسب الفترة.", fromDate: "من تاريخ", toDate: "إلى تاريخ", todayPreset: "اليوم", weekPreset: "هذا الأسبوع", monthPreset: "هذا الشهر", allTime: "منذ البداية", periodSummary: "ملخص الفترة", allTimeSummary: "الملخص العام", collected: "مجموع المداخيل", totalExpenses: "مجموع المصاريف", cashBalance: "رصيد الصندوق", advances: "التسبيقات المقبوضة", methodBreakdown: "التوزيع حسب الوسيلة", paymentsInPeriod: "أداءات الفترة", expensesInPeriod: "مصاريف الفترة", filterStudent: "جميع التلاميذ", filterClass: "جميع الأقسام", exportReport: "تصدير CSV", printReport: "طباعة التقرير", noTransactions: "لا توجد معاملات خلال هذه الفترة.", cashOnlyExplanation: "تحتسب التسبيقات ضمن المداخيل وتعرض بشكل منفصل.",
      archiveTitle: "الأرشيف", archiveSub: "اعثروا بسهولة على الوثائق الإدارية المسجلة.", addDocument: "إضافة وثيقة", searchArchive: "البحث عن وثيقة أو تلميذ…", allCategories: "جميع الفئات", document: "الوثيقة", category: "الفئة", studentOptional: "التلميذ (اختياري)", noArchive: "لم يتم العثور على وثائق.", fileName: "اسم الملف", fileHint: "في العرض التجريبي، يتم حفظ اسم الملف محلياً فقط (لا يتم رفع المحتوى).", contract: "عقد", certificate: "شهادة", other: "أخرى", medical: "طبي", registration: "تسجيل",
      newStudent: "تلميذ جديد", editStudent: "تعديل التلميذ", studentName: "الاسم الكامل", guardianName: "اسم ولي الأمر", monthlyFee: "الواجب الشهري (درهم)", dueDate: "آخر أجل للأداء", studentNote: "ملاحظة", required: "إلزامي", chooseClass: "اختيار قسم", newPayment: "أداء جديد", paymentFor: "التلميذ", paymentDate: "تاريخ الأداء", paymentAmount: "المبلغ (درهم)", paymentMethod: "وسيلة الأداء", paymentNote: "ملاحظة (اختيارية)", remaining: "المبلغ المتبقي", newDocument: "وثيقة جديدة", title: "العنوان", documentDate: "تاريخ الوثيقة", selectFile: "اختيار ملف", save: "حفظ", cancel: "إلغاء", confirmDelete: "تأكيد الحذف؟", deleted: "تم حذف العنصر.", saved: "تم حفظ التغييرات.", registered: "تم تسجيل الأداء.", documentSaved: "تمت إضافة الوثيقة إلى الأرشيف.", paymentExceeds: "لا يمكن أن يتجاوز المبلغ الرصيد المتبقي.", noClassError: "أضيفوا قسماً قبل تسجيل تلميذ.", noStudentError: "أضيفوا تلميذاً قبل تسجيل أداء.", chooseStudent: "اختيار تلميذ", today: "اليوم", language: "Français", page: "الصفحة", teacherReadOnly: "وضع الاطلاع: البحث ومشاهدة المعلومات فقط."
    }
  };
  const authCopy = {
    fr: {
      email: "Adresse e-mail", password: "Mot de passe", authFailure: "La connexion a échoué. Vérifiez votre connexion puis réessayez.", setPasswordTitle: "Définir votre mot de passe", setPasswordDesc: "Choisissez un mot de passe pour votre compte.", newPassword: "Nouveau mot de passe", confirmPassword: "Confirmer le mot de passe", savePassword: "Enregistrer le mot de passe", passwordTooShort: "Le mot de passe doit contenir au moins 8 caractères.", passwordMismatch: "Les mots de passe ne correspondent pas.", passwordSaved: "Mot de passe enregistré.", passwordSaveFailure: "Impossible d’enregistrer le mot de passe. Le lien a peut-être expiré ; demandez une nouvelle invitation.", linkExpired: "Ce lien a expiré ou a déjà été utilisé. Demandez une nouvelle invitation.", wrongCredentials: "Adresse e-mail ou mot de passe incorrect.", unauthorized: "Compte non autorisé. Contactez la direction.", loadFailure: "Impossible de charger les données. Vérifiez votre connexion puis réessayez.", retry: "Réessayer", signOut: "Se déconnecter", saveSaving: "Enregistrement…", saveSaved: "Enregistré", saveError: "Erreur d’enregistrement", saveConflict: "Conflit détecté. Les dernières données du serveur ont été rechargées.", accountsNote: "Les comptes sont créés par la direction dans Supabase.", backupReminder: "Exportez régulièrement une sauvegarde JSON et conservez-la en lieu sûr. Elle contient des données scolaires et financières sensibles.", fileHintCloud: "Le nom du fichier est conservé dans l’archive; le contenu du document n’est pas téléversé.",
      usersTitle: "Comptes utilisateurs", usersDesc: "Gestion des accès de l’établissement.", backupTitle: "Sauvegarde & restauration", backupDesc: "Exportez ou restaurez les données scolaires partagées.", exportBackup: "Exporter la sauvegarde JSON", importBackup: "Importer une sauvegarde JSON", importWarning: "Importer cette sauvegarde remplacera toutes les données scolaires actuelles dans Supabase. Continuer ?", backupExported: "Sauvegarde téléchargée.", backupImported: "Sauvegarde importée.", backupInvalid: "Fichier de sauvegarde invalide ou incompatible."
    },
    ar: {
      email: "البريد الإلكتروني", password: "كلمة المرور", authFailure: "فشل تسجيل الدخول. تحققوا من الاتصال ثم أعيدوا المحاولة.", setPasswordTitle: "تعيين كلمة المرور", setPasswordDesc: "اختاروا كلمة مرور لحسابكم.", newPassword: "كلمة المرور الجديدة", confirmPassword: "تأكيد كلمة المرور", savePassword: "حفظ كلمة المرور", passwordTooShort: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.", passwordMismatch: "كلمتا المرور غير متطابقتين.", passwordSaved: "تم حفظ كلمة المرور.", passwordSaveFailure: "تعذر حفظ كلمة المرور. ربما انتهت صلاحية الرابط؛ اطلبوا دعوة جديدة.", linkExpired: "انتهت صلاحية هذا الرابط أو تم استعماله من قبل. اطلبوا دعوة جديدة.", wrongCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.", unauthorized: "هذا الحساب غير مصرح له. يرجى الاتصال بالإدارة.", loadFailure: "تعذر تحميل البيانات. تحققوا من الاتصال ثم أعيدوا المحاولة.", retry: "إعادة المحاولة", signOut: "تسجيل الخروج", saveSaving: "جارٍ الحفظ…", saveSaved: "تم الحفظ", saveError: "خطأ في الحفظ", saveConflict: "تم اكتشاف تعارض. تم تحميل آخر بيانات الخادم.", accountsNote: "تُنشئ الإدارة الحسابات من خلال Supabase.", backupReminder: "صدّروا نسخة احتياطية بصيغة JSON بانتظام واحتفظوا بها في مكان آمن. فهي تحتوي على بيانات مدرسية ومالية حساسة.", fileHintCloud: "يُحفظ اسم الملف في الأرشيف، ولا يتم رفع محتوى الوثيقة.",
      usersTitle: "حسابات المستخدمين", usersDesc: "إدارة صلاحيات الوصول إلى المؤسسة.", backupTitle: "النسخ الاحتياطي والاستعادة", backupDesc: "تصدير أو استعادة البيانات المدرسية المشتركة.", exportBackup: "تصدير نسخة JSON", importBackup: "استيراد نسخة JSON", importWarning: "سيؤدي استيراد هذه النسخة إلى استبدال جميع البيانات المدرسية الحالية في Supabase. هل تريد المتابعة؟", backupExported: "تم تنزيل النسخة الاحتياطية.", backupImported: "تم استيراد النسخة الاحتياطية.", backupInvalid: "ملف النسخة الاحتياطية غير صالح أو غير متوافق."
    }
  };

  const emptyState = () => ({
    classes: [],
    students: [],
    payments: [],
    documents: [],
    expenses: [],
    settings: { currency: "MAD", schoolName: "G.S ABOU MAROUANE", schoolSlogan: "Pour le bon futur", dueDay: 10 }
  });
  const normalizeState = (data) => {
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid school data");
    const listKeys = ["classes", "students", "payments", "documents", "expenses"];
    if (listKeys.some((key) => data[key] !== undefined && !Array.isArray(data[key])) || (Object.keys(data).length > 0 && !listKeys.some((key) => Array.isArray(data[key])))) {
      throw new Error("Invalid school data");
    }
    if (data.settings !== undefined && (!data.settings || typeof data.settings !== "object" || Array.isArray(data.settings))) {
      throw new Error("Invalid school settings");
    }
    const normalized = {
      ...emptyState(),
      classes: Array.isArray(data.classes) ? data.classes : [],
      students: Array.isArray(data.students) ? data.students : [],
      payments: Array.isArray(data.payments) ? data.payments : [],
      documents: Array.isArray(data.documents) ? data.documents : [],
      expenses: Array.isArray(data.expenses) ? data.expenses : [],
      settings: { ...emptyState().settings, ...(data.settings || {}) }
    };
    normalized.students.forEach((student) => {
      student.monthlyFee = Number(student.monthlyFee ?? student.fee ?? 0);
      student.fee = student.monthlyFee;
      student.transportFee = Number(student.transportFee) || 0;
      student.massar = String(student.massar || "");
      student.address = String(student.address || "");
    });
    normalized.payments.forEach((payment) => {
      payment.type = payment.type === "advance" ? "advance" : "tuition";
      payment.recordedBy = String(payment.recordedBy || "—");
    });
    normalized.expenses.forEach((expense) => {
      expense.recordedBy = String(expense.recordedBy || "—");
      expense.note = String(expense.note || "");
    });
    return normalized;
  };
  let state = emptyState();
  let lang = localStorage.getItem(`${STORAGE_KEY}-lang`) || "fr";
  let role = "";
  let currentUser = null;
  let loginNotice = "";
  let loginErrorType = "";
  const initialHash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  let pendingPasswordSetup = ["invite", "recovery", "signup"].includes(initialHash.get("type"));
  let passwordSetupError = initialHash.get("error_description") || initialHash.get("error") ? "linkExpired" : "";
  let authSession = null;
  let appReady = false;
  let loadingUserId = "";
  let serverVersion = null;
  let saveTimer = null;
  let saveInFlight = false;
  let saveStatus = "saved";
  let page = "dashboard";
  let modal = null;
  let query = "";
  let selectedClass = "all";
  let selectedMethod = "all";
  let selectedCategory = "all";
  let selectedStudent = "all";
  let reportClass = "all";
  let reportFrom = MONTH + "-01";
  let reportTo = TODAY;
  const app = document.getElementById("app");
  const t = (key) => copy[lang][key] || authCopy[lang][key] || key;
  const isManager = () => role === "management";
  const logoMark = () => `<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 64 64" role="img" focusable="false">
    <path d="M8 27c8-4 16-2 23 3v23c-7-5-15-7-23-3z" fill="#e7f5fd" stroke="#102a47" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M56 27c-8-4-16-2-23 3v23c7-5 15-7 23-3z" fill="#fff" stroke="#102a47" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M13 34c5-1 10 0 14 3M13 41c5-1 10 0 14 3M51 34c-5-1-10 0-14 3M51 41c-5-1-10 0-14 3" fill="none" stroke="#76bfeb" stroke-width="2" stroke-linecap="round"/>
    <path d="m4 15 28-11 28 11-28 11z" fill="#76bfeb" stroke="#102a47" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M17 20v8c8 5 22 5 30 0v-8" fill="#b9e4fa" stroke="#102a47" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M58 15v13" fill="none" stroke="#102a47" stroke-width="2.5" stroke-linecap="round"/><circle cx="58" cy="31" r="2.5" fill="#102a47"/>
  </svg></span>`;
  const brandMarkup = () => `${logoMark()}<div><div class="brand-name">${t("school")}</div><div class="brand-sub">${t("schoolSub")}</div></div>`;
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const money = (amount) => new Intl.NumberFormat(lang === "ar" ? "ar-MA" : "fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(Number(amount) || 0);
  const formatDate = (date) => date ? new Intl.DateTimeFormat(lang === "ar" ? "ar-MA" : "fr-FR", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${date}T12:00:00`)) : "—";
  const id = (prefix) => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const roleLabel = (userRole) => t(userRole === "management" ? "management" : "teacher");
  const studentById = (studentId) => state.students.find((student) => student.id === studentId);
  const classById = (classId) => state.classes.find((item) => item.id === classId);
  const paidFor = (studentId) => state.payments.filter((payment) => payment.studentId === studentId && payment.type !== "advance").reduce((sum, payment) => sum + Number(payment.amount), 0);
  const monthlyDueFor = (student) => Number(student.monthlyFee ?? student.fee ?? 0) + Number(student.transportFee || 0);
  const balanceFor = (student) => Math.max(0, monthlyDueFor(student) - paidFor(student.id));
  const isLate = (student) => balanceFor(student) > 0 && student.dueDate && student.dueDate < TODAY;
  const setSaveStatus = (status) => {
    saveStatus = status;
    const node = app.querySelector("[data-save-status]");
    if (node) node.textContent = t(({ saving: "saveSaving", saved: "saveSaved", error: "saveError", conflict: "saveConflict" })[status]);
  };
  const loadLatestAfterConflict = async () => {
    const { data, error } = await supabaseClient.from("app_state").select("data,version").eq("id", 1).single();
    if (error) throw error;
    state = normalizeState(data.data);
    serverVersion = Number(data.version);
    setSaveStatus("conflict");
    render();
    toast(t("saveConflict"));
  };
  const flushSave = async () => {
    if (!appReady || !currentUser || saveInFlight) return;
    clearTimeout(saveTimer);
    saveTimer = null;
    saveInFlight = true;
    const snapshot = JSON.parse(JSON.stringify(state));
    setSaveStatus("saving");
    try {
      const { data: latest, error: readError } = await supabaseClient.from("app_state").select("data,version").eq("id", 1).single();
      if (readError) throw readError;
      if (Number(latest.version) !== serverVersion) {
        await loadLatestAfterConflict();
        return;
      }
      const nextVersion = serverVersion + 1;
      const { data: updated, error: updateError } = await supabaseClient
        .from("app_state")
        .update({ data: snapshot, version: nextVersion, updated_at: new Date().toISOString(), updated_by: currentUser.id })
        .eq("id", 1)
        .eq("version", serverVersion)
        .select("version")
        .maybeSingle();
      if (updateError) throw updateError;
      if (!updated) {
        await loadLatestAfterConflict();
        return;
      }
      serverVersion = Number(updated.version);
      setSaveStatus("saved");
    } catch (error) {
      console.error("Could not save school data to Supabase.", error);
      setSaveStatus("error");
    } finally {
      saveInFlight = false;
      if (saveTimer) saveTimer = setTimeout(() => void flushSave(), 600);
    }
  };
  const save = () => {
    if (!appReady || !currentUser) return;
    clearTimeout(saveTimer);
    setSaveStatus("saving");
    saveTimer = setTimeout(() => void flushSave(), 600);
  };
  const initials = (name) => String(name || "?").split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
  const endSession = async () => {
    if (saveTimer) await flushSave();
    while (saveInFlight) await new Promise((resolve) => setTimeout(resolve, 25));
    if (saveTimer) await flushSave();
    await supabaseClient.auth.signOut();
    appReady = false;
    state = emptyState();
    serverVersion = null;
    role = "";
    currentUser = null;
    modal = null;
    authSession = null;
    loginNotice = "";
    loginErrorType = "";
    render();
  };
  const studentOptions = (selected = "") => state.students.map((student) => `<option value="${escapeHtml(student.id)}" ${student.id === selected ? "selected" : ""}>${escapeHtml(student.name)} · ${escapeHtml(classById(student.classId)?.name || "—")}</option>`).join("");
  const classOptions = (selected = "all", allowAll = true) => `${allowAll ? `<option value="all">${t("classFilter")}</option>` : `<option value="">${t("chooseClass")}</option>`}${state.classes.map((item) => `<option value="${escapeHtml(item.id)}" ${item.id === selected ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}`;
  const methodLabel = (method) => t(method);
  const categoryLabel = (category) => t(category);
  const expenseCategories = ["staffSalaries", "utilities", "maintenance", "supplies", "other"];
  const dateInPeriod = (date, from, to) => (!from || date >= from) && (!to || date <= to);
  const sumAmounts = (items) => items.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const numberWordsFr = (value) => {
    const units = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize"];
    const underHundred = (n) => {
      if (n <= 16) return units[n];
      if (n < 20) return `dix-${units[n - 10]}`;
      const tens = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante"];
      if (n < 70) return `${tens[Math.floor(n / 10)]}${n % 10 === 1 ? " et un" : n % 10 ? `-${units[n % 10]}` : ""}`;
      if (n < 80) return `soixante-${underHundred(n - 60)}`;
      if (n === 80) return "quatre-vingts";
      return `quatre-vingt-${underHundred(n - 80)}`;
    };
    const underThousand = (n) => {
      if (n < 100) return underHundred(n);
      const hundreds = Math.floor(n / 100);
      const rest = n % 100;
      return `${hundreds === 1 ? "cent" : `${units[hundreds]} cent${rest ? "" : "s"}`}${rest ? ` ${underHundred(rest)}` : ""}`;
    };
    const n = Math.floor(Math.max(0, Number(value) || 0));
    if (n < 1000) return underThousand(n);
    if (n < 1_000_000) {
      const thousands = Math.floor(n / 1000);
      return `${thousands === 1 ? "mille" : `${underThousand(thousands)} mille`}${n % 1000 ? ` ${underThousand(n % 1000)}` : ""}`;
    }
    const millions = Math.floor(n / 1_000_000);
    return `${underThousand(millions)} million${millions > 1 ? "s" : ""}${n % 1_000_000 ? ` ${numberWordsFr(n % 1_000_000)}` : ""}`;
  };
  const toast = (message) => {
    document.querySelector(".toast")?.remove();
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    document.body.append(node);
    setTimeout(() => node.remove(), 2800);
  };


  function renderSetPassword() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    app.innerHTML = `<main class="login-wrap">
      <section class="login-art"><div class="brand">${brandMarkup()}</div>
        <div class="hero-copy"><div class="eyebrow">${t("system")}</div><h1>${t("hero")}</h1><p>${t("heroText")}</p></div><div class="login-foot">© 2026 ${t("school")} · ${t("powered")}</div>
      </section>
      <section class="login-panel"><div class="brand">${brandMarkup()}</div>
        <h2>${t("setPasswordTitle")}</h2><p>${t("setPasswordDesc")}</p>
        <form id="set-password-form">
          <div class="field"><label for="new-password">${t("newPassword")}</label><input id="new-password" name="password" type="password" autocomplete="new-password" minlength="8" required autofocus></div>
          <div class="field"><label for="confirm-password">${t("confirmPassword")}</label><input id="confirm-password" name="confirmPassword" type="password" autocomplete="new-password" minlength="8" required></div>
          <p class="login-error" id="set-password-error" role="alert" ${passwordSetupError ? "" : "hidden"}>${passwordSetupError ? escapeHtml(t(passwordSetupError)) : ""}</p>
          <button class="btn btn-primary" type="submit" style="width:100%;margin-top:8px">${t("savePassword")} <span aria-hidden="true">→</span></button></form>
        <button class="lang-toggle" data-action="language" style="margin-top:18px;align-self:flex-start">${t("language")}</button>
      </section></main>`;
    app.querySelector("#set-password-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const password = app.querySelector("#new-password").value;
      const confirmPassword = app.querySelector("#confirm-password").value;
      const error = app.querySelector("#set-password-error");
      const submit = app.querySelector('#set-password-form button[type="submit"]');
      const showError = (key) => { error.textContent = t(key); error.hidden = false; submit.disabled = false; };
      if (password.length < 8) return showError("passwordTooShort");
      if (password !== confirmPassword) return showError("passwordMismatch");
      submit.disabled = true;
      try {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        if (!sessionData.session) return showError("linkExpired");
        const { error: updateError } = await supabaseClient.auth.updateUser({ password });
        if (updateError) throw updateError;
        pendingPasswordSetup = false;
        passwordSetupError = "";
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        toast(t("passwordSaved"));
        await loadAppForSession(sessionData.session);
      } catch (updateError) {
        console.error("Could not set the Supabase password.", updateError);
        showError("passwordSaveFailure");
      }
    });
  }

  function renderLogin() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    app.innerHTML = `<main class="login-wrap">
      <section class="login-art"><div class="brand">${brandMarkup()}</div>
        <div class="hero-copy"><div class="eyebrow">${t("system")}</div><h1>${t("hero")}</h1><p>${t("heroText")}</p></div><div class="login-foot">© 2026 ${t("school")} · ${t("powered")}</div>
      </section>
      <section class="login-panel"><div class="brand">${brandMarkup()}</div>
        <h2>${t("loginTitle")}</h2><p>${t("loginDesc")}</p>
        ${loginNotice ? `<div class="notice" role="status">${escapeHtml(loginNotice)}</div>` : ""}
        ${loginErrorType ? `<div class="section-actions">${loginErrorType === "load" ? `<button class="btn btn-secondary" data-action="retry-load">${t("retry")}</button>` : ""}<button class="btn btn-secondary" data-action="sign-out">${t("signOut")}</button></div>` : ""}
        <form id="login-form"><div class="field"><label for="login-email">${t("email")}</label><input id="login-email" name="email" type="email" autocomplete="username" required autofocus></div>
          <div class="field"><label for="login-password">${t("password")}</label><input id="login-password" name="password" type="password" autocomplete="current-password" required></div>
          <p class="login-error" id="login-error" role="alert" hidden></p>
          <button class="btn btn-primary" type="submit" style="width:100%;margin-top:8px">${t("enter")} <span aria-hidden="true">→</span></button></form>
        <button class="lang-toggle" data-action="language" style="margin-top:18px;align-self:flex-start">${t("language")}</button>
      </section></main>`;
    app.querySelector("#login-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = app.querySelector("#login-email").value.trim();
      const password = app.querySelector("#login-password").value;
      const error = app.querySelector("#login-error");
      const submit = app.querySelector('#login-form button[type="submit"]');
      submit.disabled = true;
      try {
        const { data, error: authError } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        await loadAppForSession(data.session);
      } catch (loginError) {
        console.error("Could not sign in with Supabase.", loginError);
        error.textContent = loginError.status === 400 ? t("wrongCredentials") : t("authFailure");
        error.hidden = false;
        submit.disabled = false;
      }
    });
  }

  let loadingTask = null;
  async function loadAppForSession(session) {
    if (pendingPasswordSetup) { renderSetPassword(); return; }
    if (!session?.user) return;
    if (appReady && currentUser?.id === session.user.id) return;
    if (loadingTask && loadingUserId === session.user.id) return loadingTask;
    loadingUserId = session.user.id;
    authSession = session;
    loginNotice = "";
    loginErrorType = "";
    app.innerHTML = `<main class="login-wrap"><section class="login-panel"><div class="brand">${brandMarkup()}</div><p>${t("loadFailure")}</p></section></main>`;
    loadingTask = (async () => {
      try {
        const { data: profile, error: profileError } = await supabaseClient
          .from("profiles")
          .select("role")
          .eq("id", session.user.id)
          .maybeSingle();
        if (profileError || !profile) {
          if (profileError) console.error("Could not verify the Supabase profile.", profileError);
          const denied = !profile || profileError?.code === "42501" || profileError?.status === 401 || profileError?.status === 403;
          loginNotice = t(denied ? "unauthorized" : "loadFailure");
          loginErrorType = denied ? "unauthorized" : "load";
          return;
        }
        const { data: appState, error: stateError } = await supabaseClient
          .from("app_state")
          .select("data,version")
          .eq("id", 1)
          .single();
        if (stateError) {
          console.error("Could not load school data from Supabase.", stateError);
          if (stateError.code === "42501" || stateError.status === 401 || stateError.status === 403) {
            loginNotice = t("unauthorized");
            loginErrorType = "unauthorized";
          } else {
            loginNotice = t("loadFailure");
            loginErrorType = "load";
          }
          return;
        }
        const emptyRemoteState = !appState.data || (typeof appState.data === "object" && !Array.isArray(appState.data) && Object.keys(appState.data).length === 0);
        state = emptyRemoteState ? emptyState() : normalizeState(appState.data);
        serverVersion = Number(appState.version);
        currentUser = { id: session.user.id, email: session.user.email || "", name: session.user.email || "", role: profile.role };
        role = ["management", "admin"].includes(profile.role) ? "management" : "teacher";
        currentUser.name = currentUser.email || (role === "management" ? t("management") : t("teacher"));
        page = "dashboard";
        appReady = true;
        render();
        if (emptyRemoteState) save();
      } catch (error) {
        console.error("Could not initialize the Supabase application state.", error);
        loginNotice = t("loadFailure");
        loginErrorType = "load";
      } finally {
        loadingUserId = "";
        loadingTask = null;
        if (!appReady) renderLogin();
      }
    })();
    return loadingTask;
  }

  function navItem(key, icon, target) {
    return `<button class="nav-item ${page === target ? "active" : ""}" data-page="${target}"><span class="nav-icon" aria-hidden="true">${icon}</span><span class="nav-label">${t(key)}</span></button>`;
  }

  function renderShell(content) {
    const titleKey = ({ dashboard: "dashboard", students: "students", payments: "payments", expenses: "expenses", reports: "reports", archive: "archive", users: "usersTitle", "student-detail": "students" })[page];
    app.innerHTML = `<div class="app-shell">
      <aside class="sidebar"><div class="brand">${brandMarkup()}</div>
        <div class="nav-caption">${t("overview")}</div><nav class="nav-list">${navItem("dashboard", "◫", "dashboard")}${navItem("students", "♙", "students")}${navItem("payments", "↗", "payments")}${isManager() ? `${navItem("expenses", "−", "expenses")}${navItem("reports", "▤", "reports")}` : ""}${navItem("archive", "▧", "archive")}${isManager() ? navItem("usersTitle", "♧", "users") : ""}</nav>
        <div class="sidebar-bottom"><div class="user-chip"><div class="avatar">${initials(currentUser?.name)}</div><div class="user-copy"><div class="user-name">${escapeHtml(currentUser?.name || "")}</div><div class="user-role">${roleLabel(role)}</div></div></div>
          <button class="logout-btn" data-action="logout"><span aria-hidden="true">↪</span> <span class="logout-label">${t("logOut")}</span></button></div>
      </aside>
      <main class="main-area"><header class="topbar"><div class="header-identity"><div class="topbar-brand">${brandMarkup()}</div><span class="header-divider"></span><div class="page-title header-page">${t(titleKey)}</div></div>
        <div class="top-actions"><span class="save-status" data-save-status>${t(({ saving: "saveSaving", saved: "saveSaved", error: "saveError", conflict: "saveConflict" })[saveStatus])}</span><span class="badge badge-neutral">${roleLabel(role)}</span><button class="lang-toggle" data-action="language">${t("language")}</button></div></header>
        <section class="content">${content}</section></main>
      ${modal ? renderModal() : ""}</div>`;
  }

  function statCard(label, value, note, icon) {
    return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-note">${note}</div></article>`;
  }

  function dashboard() {
    const todayTotal = state.payments.filter((payment) => payment.date === TODAY).reduce((sum, payment) => sum + Number(payment.amount), 0);
    const monthTotal = state.payments.filter((payment) => payment.date.startsWith(MONTH)).reduce((sum, payment) => sum + Number(payment.amount), 0);
    const outstanding = state.students.reduce((sum, student) => sum + balanceFor(student), 0);
    const lateStudents = state.students.filter(isLate);
    const recent = [...state.payments].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    const lateRows = lateStudents.slice(0, 5).map((student) => `<div class="list-row"><div class="avatar">${initials(student.name)}</div><div class="list-copy"><b>${escapeHtml(student.name)}</b><small>${escapeHtml(classById(student.classId)?.name || "—")} · ${t("due")} ${formatDate(student.dueDate)}</small></div><div class="list-amount">${money(balanceFor(student))}<small>${t("late")}</small></div></div>`).join("");
    const recentRows = recent.length ? recent.map((payment) => {
      const student = studentById(payment.studentId);
      return `<div class="list-row"><div class="avatar">${initials(student?.name)}</div><div class="list-copy"><b>${escapeHtml(student?.name || "—")}</b><small>${formatDate(payment.date)} · ${methodLabel(payment.method)}</small></div><div class="list-amount">${money(payment.amount)}<small>${escapeHtml(payment.reference)}</small></div></div>`;
    }).join("") : `<div class="empty-state">${t("noPayments")}</div>`;
    const content = `<div class="welcome-row"><div><div class="eyebrow">${t("schoolDay")} · ${formatDate(TODAY)}</div><h1>${t("dashboardTitle")}, ${role === "management" ? t("manager") : t("teacher")} 👋</h1><p>${t("dashboardSub")}</p></div>${isManager() ? `<button class="btn btn-primary" data-action="new-payment">＋ ${t("addPayment")}</button>` : ""}</div>
      <div class="stats-grid">${statCard(t("daily"), money(todayTotal), t("fromPayments"), "↗")}${statCard(t("monthly"), money(monthTotal), t("fromPayments"), "▦")}${statCard(t("outstanding"), money(outstanding), `${state.students.filter((student) => balanceFor(student) > 0).length} ${t("uniqueStudents")}`, "◷")}${statCard(t("lateStudents"), String(lateStudents.length), t("pastDue"), "!")}</div>
      <div class="dashboard-grid"><div>
        <section class="panel"><div class="panel-head"><div><div class="panel-title">${t("quickActions")}</div><div class="panel-subtitle">${t("getStarted")}</div></div></div>
          <div class="quick-grid"><button class="quick-action" data-page="students"><span class="quick-icon">♙</span><span><b>${t("studentDirectory")}</b><small>${t("students")}</small></span></button>
          <button class="quick-action" data-page="payments"><span class="quick-icon">↗</span><span><b>${t("paymentHistory")}</b><small>${t("payments")}</small></span></button>
          <button class="quick-action" data-page="archive"><span class="quick-icon">▤</span><span><b>${t("archiveDocs")}</b><small>${t("archive")}</small></span></button>
          ${isManager() ? `<button class="quick-action" data-action="new-student"><span class="quick-icon">＋</span><span><b>${t("addStudent")}</b><small>${t("studentDirectory")}</small></span></button><button class="quick-action" data-action="new-expense"><span class="quick-icon">−</span><span><b>${t("addExpense")}</b><small>${t("expenses")}</small></span></button><button class="quick-action" data-page="reports"><span class="quick-icon">▤</span><span><b>${t("reports")}</b><small>${t("reportsTitle")}</small></span></button>` : ""}</div>
        </section>
        <section class="panel" style="margin-top:17px"><div class="panel-head"><div><div class="panel-title">${t("recentPayments")}</div><div class="panel-subtitle">${t("paymentHistory")}</div></div><button class="panel-link" data-page="payments">${t("seeAll")} →</button></div>${recentRows}</section>
      </div><div>
        <section class="panel"><div class="panel-head"><div><div class="panel-title">${t("lateList")}</div><div class="panel-subtitle">${lateStudents.length} ${t("uniqueStudents")}</div></div><span class="badge badge-warning">${t("lateStudents")}</span></div>${lateRows || `<div class="empty-state"><span>✓</span>${t("noLate")}</div>`}</section>
        <section class="panel" style="margin-top:17px"><div class="panel-head"><div><div class="panel-title">${t("overviewBalance")}</div><div class="panel-subtitle">${t("allClasses")}</div></div></div>${state.students.filter((student) => balanceFor(student) > 0).slice(0, 4).map((student) => `<div class="list-row"><div class="avatar">${initials(student.name)}</div><div class="list-copy"><b>${escapeHtml(student.name)}</b><small>${escapeHtml(classById(student.classId)?.name || "—")}</small></div><div class="list-amount">${money(balanceFor(student))}</div></div>`).join("") || `<div class="empty-state">${t("noLate")}</div>`}</section>
      </div></div>`;
    renderShell(content);
  }

  function studentsPage() {
    const filtered = state.students.filter((student) => {
      const search = query.trim().toLocaleLowerCase();
      return (!search || `${student.name} ${student.guardian} ${student.phone}`.toLocaleLowerCase().includes(search)) && (selectedClass === "all" || student.classId === selectedClass);
    });
    const classStrip = `<div class="classes-strip">${state.classes.map((item) => `<div class="class-chip"><span>▣</span><b>${escapeHtml(item.name)}</b><small>${escapeHtml(item.teacher || "—")} · ${state.students.filter((s) => s.classId === item.id).length}</small>${isManager() ? `<span class="class-actions"><button class="text-button" data-action="edit-class" data-id="${escapeHtml(item.id)}">${t("edit")}</button><button class="text-button danger" data-action="delete-class" data-id="${escapeHtml(item.id)}">×</button></span>` : ""}</div>`).join("") || `<div class="notice">${t("noClasses")}</div>`}</div>`;
    const rows = filtered.map((student) => {
      const balance = balanceFor(student);
      const paid = paidFor(student.id);
      const status = balance === 0 ? `<span class="badge">${t("settled")}</span>` : isLate(student) ? `<span class="badge badge-danger">${t("late")}</span>` : `<span class="badge badge-warning">${t("owing")}</span>`;
      return `<tr><td><div class="student-cell"><div class="avatar">${initials(student.name)}</div><div><b>${escapeHtml(student.name)}</b><small>${escapeHtml(student.phone || "—")}</small></div></div></td><td>${escapeHtml(classById(student.classId)?.name || "—")}</td><td>${escapeHtml(student.guardian || "—")}</td><td>${money(student.monthlyFee ?? student.fee)}</td><td class="amount-cell">${money(paid)}</td><td class="${balance ? "due-cell" : ""}">${money(balance)}</td><td>${status}</td><td>${isManager() ? `<div class="table-actions"><button class="text-button" data-action="student-detail" data-id="${escapeHtml(student.id)}">${t("details")}</button><button class="text-button" data-action="edit-student" data-id="${escapeHtml(student.id)}">${t("edit")}</button><button class="text-button" data-action="new-payment-student" data-id="${escapeHtml(student.id)}">${t("addPayment")}</button></div>` : `<span class="badge badge-neutral">${escapeHtml(classById(student.classId)?.name || "—")}</span>`}</td></tr>`;
    }).join("");
    const content = `<div class="section-head"><div><h1>${t("directoryTitle")}</h1><p>${t("directorySub")}</p></div><div class="section-actions">${isManager() ? `<button class="btn btn-secondary" data-action="new-class">＋ ${t("addClass")}</button><button class="btn btn-primary" data-action="new-student">＋ ${t("addStudent")}</button>` : ""}</div></div>
      <section class="panel" style="margin-bottom:17px"><div class="panel-head"><div><div class="panel-title">${t("manageClasses")}</div><div class="panel-subtitle">${state.classes.length} ${t("class")}</div></div></div>${classStrip}</section>
      <div class="toolbar"><div class="search-box"><span class="search-symbol">⌕</span><input id="student-search" type="search" placeholder="${t("searchStudent")}" value="${escapeHtml(query)}"></div><select class="filter-select" id="class-filter">${classOptions(selectedClass)}</select></div>
      <div class="table-panel"><div class="table-wrap"><table><thead><tr><th>${t("student")}</th><th>${t("class")}</th><th>${t("guardian")}</th><th>${t("fee")}</th><th>${t("paid")}</th><th>${t("due")}</th><th>${t("status")}</th><th>${t("actions")}</th></tr></thead><tbody>${rows || `<tr><td colspan="8"><div class="empty-state">${t("noStudents")}</div></td></tr>`}</tbody></table></div></div>`;
    renderShell(content);
  }

  function paymentsPage() {
    const methods = ["cash", "bank", "cheque"];
    const filtered = [...state.payments].sort((a, b) => b.date.localeCompare(a.date)).filter((payment) => {
      const student = studentById(payment.studentId);
      const search = query.trim().toLocaleLowerCase();
      return (!search || `${student?.name || ""} ${payment.reference} ${payment.note || ""}`.toLocaleLowerCase().includes(search)) && (selectedMethod === "all" || payment.method === selectedMethod);
    });
    const rows = filtered.map((payment) => {
      const student = studentById(payment.studentId);
      return `<tr><td>${formatDate(payment.date)}</td><td><div class="student-cell"><div class="avatar">${initials(student?.name)}</div><div><b>${escapeHtml(student?.name || "—")}</b><small>${escapeHtml(classById(student?.classId)?.name || "—")}</small></div></div></td><td class="amount-cell">${money(payment.amount)}</td><td><span class="badge badge-neutral">${methodLabel(payment.method)}</span></td><td>${escapeHtml(payment.reference)}</td><td>${escapeHtml(payment.note || "—")}</td><td><button class="btn btn-secondary btn-small" data-action="receipt" data-id="${escapeHtml(payment.id)}">▤ ${t("receipt")}</button></td></tr>`;
    }).join("");
    const content = `<div class="section-head"><div><h1>${t("paymentTitle")}</h1><p>${t("paymentSub")}</p></div>${isManager() ? `<button class="btn btn-primary" data-action="new-payment">＋ ${t("addPayment")}</button>` : ""}</div>
      <div class="toolbar"><div class="search-box"><span class="search-symbol">⌕</span><input id="payment-search" type="search" placeholder="${t("searchPayment")}" value="${escapeHtml(query)}"></div><select id="method-filter" class="filter-select"><option value="all">${t("allMethods")}</option>${methods.map((method) => `<option value="${method}" ${selectedMethod === method ? "selected" : ""}>${methodLabel(method)}</option>`).join("")}</select></div>
      <div class="table-panel"><div class="table-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("student")}</th><th>${t("amount")}</th><th>${t("method")}</th><th>${t("reference")}</th><th>${t("note")}</th><th>${t("receipt")}</th></tr></thead><tbody>${rows || `<tr><td colspan="7"><div class="empty-state">${t("noHistory")}</div></td></tr>`}</tbody></table></div></div>`;
    renderShell(content);
  }

  function studentDetailPage() {
    const student = studentById(selectedStudent);
    if (!student) { page = "students"; return studentsPage(); }
    const history = state.payments.filter((payment) => payment.studentId === student.id).sort((a, b) => b.date.localeCompare(a.date));
    const rows = history.map((payment) => `<tr><td>${formatDate(payment.date)}</td><td>${payment.type === "advance" ? t("advance") : t("tuition")}</td><td class="amount-cell">${money(payment.amount)}</td><td>${methodLabel(payment.method)}</td><td>${escapeHtml(payment.reference)}</td><td><button class="btn btn-secondary btn-small" data-action="receipt" data-id="${escapeHtml(payment.id)}">${t("print")}</button></td></tr>`).join("");
    const content = `<div class="section-head"><div><h1>${escapeHtml(student.name)}</h1><p>${t("details")} · ${escapeHtml(classById(student.classId)?.name || "—")}</p></div><div class="section-actions"><button class="btn btn-secondary" data-page="students">← ${t("students")}</button><button class="btn btn-primary" data-action="new-payment-student" data-id="${escapeHtml(student.id)}">＋ ${t("addPayment")}</button></div></div>
      <div class="stats-grid profile-stats">${statCard(t("monthlyTotal"), money(monthlyDueFor(student)), `${t("fee")}: ${money(student.monthlyFee ?? student.fee)} · ${t("transportFee")}: ${money(student.transportFee)}`, "◷")}${statCard(t("paid"), money(paidFor(student.id)), t("paymentHistory"), "↗")}${statCard(t("remaining"), money(balanceFor(student)), t("monthlyTotal"), "!")}</div>
      <section class="panel profile-panel"><div class="panel-head"><div><div class="panel-title">${t("details")}</div><div class="panel-subtitle">${escapeHtml(classById(student.classId)?.name || "—")}</div></div><button class="btn btn-secondary btn-small" data-action="edit-student" data-id="${escapeHtml(student.id)}">${t("edit")}</button></div><div class="profile-grid">
      <div><small>${t("massar")}</small><b>${escapeHtml(student.massar || "—")}</b></div><div><small>${t("guardian")}</small><b>${escapeHtml(student.guardian || "—")}</b></div><div><small>${t("phone")}</small><b>${escapeHtml(student.phone || "—")}</b></div><div><small>${t("address")}</small><b>${escapeHtml(student.address || "—")}</b></div>
      <div><small>${t("fee")}</small><b>${money(student.monthlyFee ?? student.fee)}</b></div><div><small>${t("transportFee")}</small><b>${money(student.transportFee)}</b></div></div></section>
      <section class="panel" style="margin-top:17px"><div class="panel-head"><div><div class="panel-title">${t("paymentHistory")}</div><div class="panel-subtitle">${history.length} · ${money(sumAmounts(history))}</div></div></div><div class="table-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("purpose")}</th><th>${t("amount")}</th><th>${t("method")}</th><th>${t("reference")}</th><th>${t("receipt")}</th></tr></thead><tbody>${rows || `<tr><td colspan="6"><div class="empty-state">${t("noHistory")}</div></td></tr>`}</tbody></table></div></section>`;
    renderShell(content);
  }

  function expensesPage() {
    const rows = [...state.expenses].sort((a, b) => b.date.localeCompare(a.date)).map((expense) => `<tr><td>${formatDate(expense.date)}</td><td><b>${escapeHtml(expense.description)}</b>${expense.note ? `<small class="table-note">${escapeHtml(expense.note)}</small>` : ""}</td><td><span class="badge badge-neutral">${t(expense.category)}</span></td><td class="due-cell">${money(expense.amount)}</td><td>${escapeHtml(expense.recordedBy || "—")}</td><td><div class="table-actions"><button class="text-button" data-action="edit-expense" data-id="${escapeHtml(expense.id)}">${t("edit")}</button><button class="text-button danger" data-action="delete-expense" data-id="${escapeHtml(expense.id)}">${t("remove")}</button></div></td></tr>`).join("");
    const content = `<div class="section-head"><div><h1>${t("expensesTitle")}</h1><p>${t("expensesSub")}</p></div><button class="btn btn-primary" data-action="new-expense">＋ ${t("addExpense")}</button></div>
      <div class="stats-grid">${statCard(t("totalExpenses"), money(sumAmounts(state.expenses)), t("allTime"), "−")}</div>
      <div class="table-panel"><div class="table-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("description")}</th><th>${t("expenseCategory")}</th><th>${t("amount")}</th><th>${t("recordedBy")}</th><th>${t("actions")}</th></tr></thead><tbody>${rows || `<tr><td colspan="6"><div class="empty-state">${t("noExpenses")}</div></td></tr>`}</tbody></table></div></div>`;
    renderShell(content);
  }

  function reportsPage() {
    let from = reportFrom || reportTo;
    let to = reportTo || reportFrom;
    if (from && to && from > to) [from, to] = [to, from];
    const payments = state.payments.filter((payment) => dateInPeriod(payment.date, from, to) && (selectedStudent === "all" || payment.studentId === selectedStudent) && (reportClass === "all" || studentById(payment.studentId)?.classId === reportClass));
    const expenses = state.expenses.filter((expense) => dateInPeriod(expense.date, from, to));
    const allCollected = sumAmounts(state.payments);
    const allExpenses = sumAmounts(state.expenses);
    const periodCollected = sumAmounts(payments);
    const periodExpenses = sumAmounts(expenses);
    const paymentRows = [...payments].sort((a, b) => b.date.localeCompare(a.date)).map((payment) => {
      const student = studentById(payment.studentId);
      return `<tr><td>${formatDate(payment.date)}</td><td><b>${escapeHtml(student?.name || "—")}</b><small class="table-note">${escapeHtml(classById(student?.classId)?.name || "—")}</small></td><td class="amount-cell">${money(payment.amount)}</td><td>${methodLabel(payment.method)}</td><td>${payment.type === "advance" ? t("advance") : t("tuition")}</td><td>${escapeHtml(payment.reference)}</td></tr>`;
    }).join("");
    const expenseRows = [...expenses].sort((a, b) => b.date.localeCompare(a.date)).map((expense) => `<tr><td>${formatDate(expense.date)}</td><td>${escapeHtml(expense.description)}</td><td>${t(expense.category)}</td><td class="due-cell">${money(expense.amount)}</td><td>${escapeHtml(expense.recordedBy || "—")}</td></tr>`).join("");
    const methodTotals = ["cash", "bank", "cheque"].map((method) => `<div class="method-total"><span>${t(method)}</span><b>${money(sumAmounts(payments.filter((payment) => payment.method === method)))}</b></div>`).join("");
    const allMethodTotals = ["cash", "bank", "cheque"].map((method) => `<div class="method-total"><span>${t(method)}</span><b>${money(sumAmounts(state.payments.filter((payment) => payment.method === method)))}</b></div>`).join("");
    const content = `<div class="section-head"><div><h1>${t("reportsTitle")}</h1><p>${t("reportsSub")}</p></div><div class="section-actions"><button class="btn btn-secondary" data-action="export-report">⇩ ${t("exportReport")}</button><button class="btn btn-secondary" data-action="print-report">▤ ${t("printReport")}</button></div></div>
      <section class="panel report-filters"><div class="toolbar report-toolbar"><div class="field"><label>${t("fromDate")}</label><input id="report-from" type="date" value="${escapeHtml(reportFrom)}"></div><div class="field"><label>${t("toDate")}</label><input id="report-to" type="date" value="${escapeHtml(reportTo)}"></div><select id="report-student" class="filter-select"><option value="all">${t("filterStudent")}</option>${studentOptionsForFilter(selectedStudent)}</select><select id="report-class" class="filter-select">${classOptions(reportClass)}</select></div>
      <div class="preset-actions"><button class="btn btn-small btn-secondary" data-action="report-preset" data-value="today">${t("todayPreset")}</button><button class="btn btn-small btn-secondary" data-action="report-preset" data-value="week">${t("weekPreset")}</button><button class="btn btn-small btn-secondary" data-action="report-preset" data-value="month">${t("monthPreset")}</button></div></section>
      <div class="report-block"><h2 class="report-heading">${t("periodSummary")} <span>${formatDate(from)} – ${formatDate(to)}</span></h2><div class="stats-grid">${statCard(t("collected"), money(periodCollected), t("advances") + `: ${money(sumAmounts(payments.filter((payment) => payment.type === "advance")))}`, "↗")}${statCard(t("totalExpenses"), money(periodExpenses), t("expensesInPeriod"), "−")}${statCard(t("cashBalance"), money(periodCollected - periodExpenses), t("collected") + " − " + t("totalExpenses"), "◷")}${statCard(t("advances"), money(sumAmounts(payments.filter((payment) => payment.type === "advance"))), t("cashOnlyExplanation"), "＋")}</div>
      <section class="panel method-panel"><div class="panel-head"><div class="panel-title">${t("methodBreakdown")}</div></div><div class="method-totals">${methodTotals}</div></section></div>
      <div class="report-block"><h2 class="report-heading">${t("allTimeSummary")}</h2><div class="stats-grid">${statCard(t("collected"), money(allCollected), `${state.payments.length} ${t("payments")}`, "↗")}${statCard(t("totalExpenses"), money(allExpenses), `${state.expenses.length} ${t("expenses")}`, "−")}${statCard(t("cashBalance"), money(allCollected - allExpenses), t("allTime"), "◷")}${statCard(t("advances"), money(sumAmounts(state.payments.filter((payment) => payment.type === "advance"))), t("cashOnlyExplanation"), "＋")}</div><section class="panel method-panel"><div class="panel-head"><div class="panel-title">${t("methodBreakdown")}</div></div><div class="method-totals">${allMethodTotals}</div></section></div>
      <section class="panel report-table-panel"><div class="panel-head"><div><div class="panel-title">${t("paymentsInPeriod")}</div><div class="panel-subtitle">${payments.length} · ${money(periodCollected)}</div></div></div><div class="table-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("student")} / ${t("class")}</th><th>${t("amount")}</th><th>${t("method")}</th><th>${t("purpose")}</th><th>${t("reference")}</th></tr></thead><tbody>${paymentRows || `<tr><td colspan="6"><div class="empty-state">${t("noTransactions")}</div></td></tr>`}</tbody></table></div></section>
      <section class="panel report-table-panel"><div class="panel-head"><div><div class="panel-title">${t("expensesInPeriod")}</div><div class="panel-subtitle">${expenses.length} · ${money(periodExpenses)}</div></div></div><div class="table-wrap"><table><thead><tr><th>${t("date")}</th><th>${t("description")}</th><th>${t("expenseCategory")}</th><th>${t("amount")}</th><th>${t("recordedBy")}</th></tr></thead><tbody>${expenseRows || `<tr><td colspan="5"><div class="empty-state">${t("noTransactions")}</div></td></tr>`}</tbody></table></div></section>`;
    renderShell(content);
  }

  function studentOptionsForFilter(selected) {
    return state.students.map((student) => `<option value="${escapeHtml(student.id)}" ${student.id === selected ? "selected" : ""}>${escapeHtml(student.name)}</option>`).join("");
  }

  function archivePage() {
    const categories = ["registration", "contract", "certificate", "medical", "other"];
    const filtered = [...state.documents].sort((a, b) => b.date.localeCompare(a.date)).filter((document) => {
      const student = studentById(document.studentId);
      const search = query.trim().toLocaleLowerCase();
      return (!search || `${document.title} ${document.fileName} ${student?.name || ""} ${document.note || ""}`.toLocaleLowerCase().includes(search)) && (selectedCategory === "all" || document.category === selectedCategory);
    });
    const cards = filtered.map((document) => {
      const student = studentById(document.studentId);
      return `<tr><td><div class="archive-card"><div class="file-icon">▤</div><div class="file-info"><b>${escapeHtml(document.title)}</b><small>${escapeHtml(document.fileName || "—")}</small>${document.note ? `<div class="archive-note">${escapeHtml(document.note)}</div>` : ""}</div></div></td><td>${student ? `<div class="student-cell"><div class="avatar">${initials(student.name)}</div><div><b>${escapeHtml(student.name)}</b><small>${escapeHtml(classById(student.classId)?.name || "—")}</small></div></div>` : "—"}</td><td><span class="badge badge-neutral">${categoryLabel(document.category)}</span></td><td>${formatDate(document.date)}</td>${isManager() ? `<td><button class="text-button danger" data-action="delete-document" data-id="${escapeHtml(document.id)}">${t("remove")}</button></td>` : ""}</tr>`;
    }).join("");
    const content = `<div class="section-head"><div><h1>${t("archiveTitle")}</h1><p>${t("archiveSub")}</p></div>${isManager() ? `<button class="btn btn-primary" data-action="new-document">＋ ${t("addDocument")}</button>` : ""}</div>
      <div class="notice">${t("fileHintCloud")}</div>
      <div class="toolbar"><div class="search-box"><span class="search-symbol">⌕</span><input id="archive-search" type="search" placeholder="${t("searchArchive")}" value="${escapeHtml(query)}"></div><select id="category-filter" class="filter-select"><option value="all">${t("allCategories")}</option>${categories.map((category) => `<option value="${category}" ${selectedCategory === category ? "selected" : ""}>${categoryLabel(category)}</option>`).join("")}</select></div>
      <div class="table-panel"><div class="table-wrap"><table><thead><tr><th>${t("document")}</th><th>${t("student")}</th><th>${t("category")}</th><th>${t("date")}</th>${isManager() ? `<th>${t("actions")}</th>` : ""}</tr></thead><tbody>${cards || `<tr><td colspan="${isManager() ? 5 : 4}"><div class="empty-state">${t("noArchive")}</div></td></tr>`}</tbody></table></div></div>`;
    renderShell(content);
  }

  function usersPage() {
    const content = `<div class="section-head"><div><h1>${t("usersTitle")}</h1><p>${t("usersDesc")}</p></div></div>
      <div class="notice">${t("accountsNote")}</div>
      <section class="panel backup-panel"><div class="panel-head"><div><div class="panel-title">${t("backupTitle")}</div><div class="panel-subtitle">${t("backupDesc")}</div></div></div>
        <div class="notice">${t("backupReminder")}</div>
        <div class="backup-actions"><button class="btn btn-secondary" data-action="export-backup">⇩ ${t("exportBackup")}</button><button class="btn btn-secondary" data-action="choose-import">⇧ ${t("importBackup")}</button><input id="backup-file" class="visually-hidden" type="file" accept="application/json,.json"></div>
      </section>`;
    renderShell(content);
  }

  function renderModal() {
    if (modal.type === "student") {
      const existing = modal.id ? state.students.find((student) => student.id === modal.id) : null;
      const value = (key) => escapeHtml(existing?.[key] || "");
      return `<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-head"><div><h2 id="modal-title">${existing ? t("editStudent") : t("newStudent")}</h2><p>${t("directorySub")}</p></div><button class="modal-close" data-action="close-modal" aria-label="${t("cancel")}">×</button></header>
        <form class="modal-body" id="student-form"><div class="form-grid"><div class="field full"><label>${t("studentName")} <span class="required">*</span></label><input name="name" required value="${value("name")}"></div>
        <div class="field"><label>${t("class")} <span class="required">*</span></label><select name="classId" required>${classOptions(existing?.classId || "", false)}</select></div>
        <div class="field"><label>${t("fee")} (MAD) <span class="required">*</span></label><input name="monthlyFee" type="number" min="0" step="50" required value="${value("monthlyFee")}"></div>
        <div class="field"><label>${t("transportFee")} (MAD)</label><input name="transportFee" type="number" min="0" step="10" value="${value("transportFee")}"></div>
        <div class="field"><label>${t("massar")}</label><input name="massar" value="${value("massar")}"></div>
        <div class="field"><label>${t("guardianName")}</label><input name="guardian" value="${value("guardian")}"></div><div class="field"><label>${t("phone")}</label><input name="phone" type="tel" value="${value("phone")}"></div>
        <div class="field full"><label>${t("address")}</label><input name="address" value="${value("address")}"></div>
        <div class="field"><label>${t("dueDate")}</label><input name="dueDate" type="date" value="${value("dueDate")}"></div><div class="field"><label>${t("studentNote")}</label><input name="note" value="${value("note")}"></div></div>
        <div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${t("cancel")}</button><button class="btn btn-primary">${t("save")}</button></div></form></section></div>`;
    }
    if (modal.type === "class") {
      const existing = modal.id ? classById(modal.id) : null;
      return `<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-head"><div><h2 id="modal-title">${existing ? t("editClass") : t("addClass")}</h2></div><button class="modal-close" data-action="close-modal">×</button></header><form class="modal-body" id="class-form"><div class="form-grid"><div class="field"><label>${t("className")} <span class="required">*</span></label><input name="name" required value="${escapeHtml(existing?.name || "")}"></div><div class="field"><label>${t("classTeacher")}</label><input name="teacher" value="${escapeHtml(existing?.teacher || "")}"></div></div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${t("cancel")}</button><button class="btn btn-primary">${t("save")}</button></div></form></section></div>`;
    }
    if (modal.type === "payment") {
      const student = studentById(modal.studentId) || state.students[0];
      const balance = student ? balanceFor(student) : 0;
      return `<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-head"><div><h2 id="modal-title">${t("newPayment")}</h2><p>${t("paymentSub")}</p></div><button class="modal-close" data-action="close-modal">×</button></header>
        <form class="modal-body" id="payment-form"><div class="form-grid"><div class="field full"><label>${t("paymentFor")} <span class="required">*</span></label><select name="studentId" id="payment-student" required>${studentOptions(modal.studentId || "")}</select></div>
        <div class="field"><label>${t("paymentAmount")} <span class="required">*</span></label><input name="amount" type="number" min="1" step="1" max="${balance}" required><div class="readonly-hint" id="remaining-hint">${t("remaining")}: ${money(balance)}</div></div>
        <div class="field"><label>${t("paymentDate")} <span class="required">*</span></label><input name="date" type="date" required value="${TODAY}"></div>
        <div class="field"><label>${t("paymentMethod")} <span class="required">*</span></label><select name="method" required><option value="cash">${t("cash")}</option><option value="bank">${t("bank")}</option><option value="cheque">${t("cheque")}</option></select></div>
        <div class="field"><label>${t("purpose")}</label><select name="type" id="payment-type"><option value="tuition">${t("tuition")}</option><option value="advance">${t("advance")}</option></select></div>
        <div class="field"><label>${t("paymentNote")}</label><input name="note" placeholder="${t("note")}"></div></div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${t("cancel")}</button><button class="btn btn-primary">${t("save")}</button></div></form></section></div>`;
    }
    if (modal.type === "expense") {
      const existing = modal.id ? state.expenses.find((expense) => expense.id === modal.id) : null;
      const val = (key) => escapeHtml(existing?.[key] ?? "");
      return `<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-head"><div><h2 id="modal-title">${existing ? t("edit") : t("addExpense")}</h2><p>${t("expensesSub")}</p></div><button class="modal-close" data-action="close-modal">×</button></header>
        <form class="modal-body" id="expense-form"><div class="form-grid"><div class="field full"><label>${t("description")} <span class="required">*</span></label><input name="description" required value="${val("description")}"></div>
        <div class="field"><label>${t("expenseCategory")} <span class="required">*</span></label><select name="category" required>${expenseCategories.map((category) => `<option value="${category}" ${existing?.category === category ? "selected" : ""}>${t(category)}</option>`).join("")}</select></div>
        <div class="field"><label>${t("amount")} (MAD) <span class="required">*</span></label><input name="amount" type="number" min="0.01" step="0.01" required value="${val("amount")}"></div>
        <div class="field"><label>${t("date")} <span class="required">*</span></label><input name="date" type="date" required value="${val("date") || TODAY}"></div>
        <div class="field full"><label>${t("note")}</label><textarea name="note">${val("note")}</textarea></div></div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${t("cancel")}</button><button class="btn btn-primary">${t("save")}</button></div></form></section></div>`;
    }
    if (modal.type === "document") {
      const categories = ["registration", "contract", "certificate", "medical", "other"];
      return `<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-head"><div><h2 id="modal-title">${t("newDocument")}</h2><p>${t("archiveSub")}</p></div><button class="modal-close" data-action="close-modal">×</button></header>
        <form class="modal-body" id="document-form"><div class="form-grid"><div class="field full"><label>${t("title")} <span class="required">*</span></label><input name="title" required></div>
        <div class="field"><label>${t("studentOptional")}</label><select name="studentId"><option value="">—</option>${studentOptions()}</select></div>
        <div class="field"><label>${t("category")} <span class="required">*</span></label><select name="category">${categories.map((category) => `<option value="${category}">${categoryLabel(category)}</option>`).join("")}</select></div>
        <div class="field"><label>${t("documentDate")}</label><input name="date" type="date" value="${TODAY}" required></div>
        <div class="field"><label>${t("selectFile")}</label><input name="file" type="file"></div>
        <div class="field full"><label>${t("note")}</label><textarea name="note"></textarea></div></div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${t("cancel")}</button><button class="btn btn-primary">${t("save")}</button></div></form></section></div>`;
    }
    return "";
  }

  function render() {
    if (pendingPasswordSetup) return renderSetPassword();
    if (!role) {
      if (loadingUserId) {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        app.innerHTML = `<main class="login-wrap"><section class="login-panel"><div class="brand">${brandMarkup()}</div><p>${t("loginDesc")}</p></section></main>`;
        return;
      }
      return renderLogin();
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if (page === "dashboard") return dashboard();
    if (page === "students") return studentsPage();
    if (page === "payments") return paymentsPage();
    if (page === "expenses" && isManager()) return expensesPage();
    if (page === "reports" && isManager()) return reportsPage();
    if (page === "student-detail" && isManager()) return studentDetailPage();
    if (page === "users" && isManager()) return usersPage();
    return archivePage();
  }

  function switchPage(target) {
    if (["users", "expenses", "reports", "student-detail"].includes(target) && !isManager()) return;
    page = target;
    query = "";
    render();
  }

  function printReceipt(paymentId) {
    const payment = state.payments.find((item) => item.id === paymentId);
    if (!payment) return;
    const student = studentById(payment.studentId);
    const printWindow = window.open("", "_blank", "width=720,height=760");
    if (!printWindow) {
      toast(lang === "fr" ? "Autorisez les fenêtres pop-up pour imprimer le reçu." : "يرجى السماح بالنوافذ المنبثقة لطباعة الوصل.");
      return;
    }
    const paidAtReceipt = state.payments.filter((item) => item.studentId === payment.studentId && item.type !== "advance" && (item.date < payment.date || (item.date === payment.date && state.payments.indexOf(item) <= state.payments.indexOf(payment)))).reduce((sum, item) => sum + Number(item.amount), 0);
    const remaining = Math.max(0, monthlyDueFor(student) - paidAtReceipt);
    const content = `<!doctype html><html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}"><head><meta charset="utf-8"><title>${t("receiptTitle")} · ${escapeHtml(payment.reference)}</title><style>
      *{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#102a47;margin:0;padding:34px;background:#eef3f8}.receipt{max-width:700px;margin:auto;border:1px solid #d9e4ed;border-radius:16px;padding:38px;background:white;box-shadow:0 14px 40px #102a4712}.brand{display:flex;align-items:center;gap:12px;padding-bottom:22px;border-bottom:1px solid #e3ebf2}.brand-mark{width:52px;height:52px;display:block;flex:0 0 auto}.brand-mark svg{display:block;width:100%;height:100%}.brand-name{font-weight:bold;font-size:18px;letter-spacing:.2px}.brand-sub{color:#5d7186;font-size:12px;margin-top:4px}.slogan{margin-inline-start:auto;color:#718397;font-size:12px}.title{font-size:23px;margin:25px 0 7px}.reference{color:#748099;font-size:12px}.amount{margin:23px 0 5px;padding:20px;border-radius:12px;background:#e8f5fc;color:#102a47;font-size:28px;font-weight:bold}.words{color:#687a8e;font-size:12px;margin:8px 2px 20px}.row{display:flex;justify-content:space-between;gap:20px;padding:12px 0;border-bottom:1px solid #edf0f5;font-size:13px}.row span:first-child{color:#748099}.note{margin-top:14px;font-size:13px;color:#536078}.sign{min-height:90px;margin-top:42px;padding-top:18px;text-align:${lang === "ar" ? "left" : "right"};color:#748099;font-size:12px}.sign span{display:inline-block;width:180px;border-top:1px solid #aeb9c4;padding-top:8px}@media print{body{padding:0;background:white}.receipt{max-width:none;border:0;border-radius:0;padding:20px;box-shadow:none}.amount{print-color-adjust:exact;-webkit-print-color-adjust:exact}}</style></head><body><main class="receipt"><div class="brand">${brandMarkup()}<div class="slogan">${t("schoolSub")}</div></div><h1 class="title">${t("receiptTitle")}</h1><div class="reference">${t("receiptNo")}: ${escapeHtml(payment.reference)}</div><div class="amount">${money(payment.amount)}</div><div class="words">${t("amountWords")}: ${numberWordsFr(payment.amount)} dirhams</div><div class="row"><span>${t("receivedFrom")}</span><b>${escapeHtml(student?.name || "—")}</b></div><div class="row"><span>${t("massar")}</span><b>${escapeHtml(student?.massar || "—")}</b></div><div class="row"><span>${t("class")}</span><b>${escapeHtml(classById(student?.classId)?.name || "—")}</b></div><div class="row"><span>${t("monthlyTotal")}</span><b>${money(monthlyDueFor(student))}</b></div><div class="row"><span>${t("paid")}</span><b>${money(paidAtReceipt)}</b></div><div class="row"><span>${t("purpose")}</span><b>${payment.type === "advance" ? t("advance") : escapeHtml(payment.note || t("tuition"))}</b></div><div class="row"><span>${t("date")}</span><b>${formatDate(payment.date)}</b></div><div class="row"><span>${t("method")}</span><b>${methodLabel(payment.method)}</b></div><div class="row"><span>${t("balanceAfter")}</span><b>${money(remaining)}</b></div>${payment.note ? `<p class="note">${t("note")}: ${escapeHtml(payment.note)}</p>` : ""}<div class="sign"><span>${t("signature")}</span></div></main><script>window.onload=()=>window.print();</script></body></html>`;
    printWindow.document.open();
    printWindow.document.write(content);
    printWindow.document.close();
  }

  function validBackup(parsed) {
    const data = parsed?.data;
    if (parsed?.format !== "school-payments-backup-v1" || !data || !["classes", "students", "payments", "documents"].every((key) => Array.isArray(data[key])) || (data.expenses !== undefined && !Array.isArray(data.expenses))) return false;
    const idsUnique = (items) => items.every((item) => item && typeof item.id === "string") && new Set(items.map((item) => item.id)).size === items.length;
    const validDate = (value) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
    const expenses = data.expenses || [];
    if (![data.classes, data.students, data.payments, data.documents, expenses].every(idsUnique)) return false;
    if (!data.classes.every((item) => typeof item.name === "string")) return false;
    if (!data.students.every((item) => typeof item.name === "string" && Number.isFinite(Number(item.monthlyFee ?? item.fee)) && Number(item.monthlyFee ?? item.fee) >= 0 && Number(item.transportFee || 0) >= 0 && data.classes.some((group) => group.id === item.classId) && (!item.dueDate || validDate(item.dueDate)))) return false;
    if (!data.payments.every((item) => typeof item.studentId === "string" && data.students.some((student) => student.id === item.studentId) && Number.isFinite(Number(item.amount)) && item.amount > 0 && validDate(item.date) && ["cash", "bank", "cheque"].includes(item.method) && (!item.type || ["tuition", "advance"].includes(item.type)))) return false;
    if (!data.documents.every((item) => typeof item.title === "string" && validDate(item.date) && ["registration", "contract", "certificate", "medical", "other"].includes(item.category) && (!item.studentId || data.students.some((student) => student.id === item.studentId)))) return false;
    if (!expenses.every((item) => typeof item.description === "string" && Number.isFinite(Number(item.amount)) && item.amount > 0 && validDate(item.date) && expenseCategories.includes(item.category))) return false;
    return true;
  }

  app.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action], [data-page]");
    if (!target) return;
    if (target.dataset.page) return switchPage(target.dataset.page);
    const action = target.dataset.action;
    if (action === "language") {
      lang = lang === "fr" ? "ar" : "fr";
      localStorage.setItem(`${STORAGE_KEY}-lang`, lang);
      return render();
    }
    if (action === "logout") return endSession();
    if (action === "export-backup" && isManager()) {
      const backupData = { classes: state.classes, students: state.students, payments: state.payments, documents: state.documents, expenses: state.expenses, settings: state.settings };
      const blob = new Blob([JSON.stringify({ format: "school-payments-backup-v1", exportedAt: new Date().toISOString(), data: backupData }, null, 2)], { type: "application/json" });
      const link = document.createElement("a");
      const objectUrl = URL.createObjectURL(blob);
      link.href = objectUrl;
      link.download = `school-payments-backup-${TODAY}.json`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
      return toast(t("backupExported"));
    }
    if (action === "choose-import" && isManager()) return app.querySelector("#backup-file")?.click();
    if (action === "retry-load" && authSession) return void loadAppForSession(authSession);
    if (action === "sign-out") return endSession();
    if (action === "new-student") { if (isManager()) { if (!state.classes.length) return toast(t("noClassError")); modal = { type: "student" }; render(); } return; }
    if (action === "edit-student") { if (isManager()) { modal = { type: "student", id: target.dataset.id }; render(); } return; }
    if (action === "student-detail" && isManager()) { selectedStudent = target.dataset.id; page = "student-detail"; return render(); }
    if (action === "new-class") { if (isManager()) { modal = { type: "class" }; render(); } return; }
    if (action === "edit-class") { if (isManager()) { modal = { type: "class", id: target.dataset.id }; render(); } return; }
    if (action === "new-payment" || action === "new-payment-student") {
      if (!isManager()) return;
      if (!state.students.length) return toast(t("noStudentError"));
      modal = { type: "payment", studentId: target.dataset.id || "" };
      render();
      return;
    }
    if (action === "new-document") { if (isManager()) { modal = { type: "document" }; render(); } return; }
    if (action === "new-expense" && isManager()) { modal = { type: "expense" }; return render(); }
    if (action === "edit-expense" && isManager()) { modal = { type: "expense", id: target.dataset.id }; return render(); }
    if (action === "delete-expense" && isManager()) {
      if (!window.confirm(t("confirmDelete"))) return;
      state.expenses = state.expenses.filter((expense) => expense.id !== target.dataset.id);
      save(); toast(t("deleted")); return render();
    }
    if (action === "report-preset" && isManager()) {
      const now = new Date();
      const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      if (target.dataset.value === "today") reportFrom = reportTo = today;
      if (target.dataset.value === "week") {
        const start = new Date(`${today}T12:00:00`);
        start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
        reportFrom = new Date(start.getTime() - start.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
        reportTo = today;
      }
      if (target.dataset.value === "month") { reportFrom = today.slice(0, 7) + "-01"; reportTo = today; }
      return render();
    }
    if (action === "print-report" && isManager()) { window.print(); return; }
    if (action === "export-report" && isManager()) {
      const headers = [t("date"), t("student"), t("class"), t("description"), t("expenseCategory"), t("amount"), t("method"), t("reference")];
      let exportFrom = reportFrom || reportTo;
      let exportTo = reportTo || reportFrom;
      if (exportFrom && exportTo && exportFrom > exportTo) [exportFrom, exportTo] = [exportTo, exportFrom];
      const lines = [headers, ...state.payments.filter((payment) => dateInPeriod(payment.date, exportFrom, exportTo) && (selectedStudent === "all" || payment.studentId === selectedStudent) && (reportClass === "all" || studentById(payment.studentId)?.classId === reportClass)).map((payment) => {
        const student = studentById(payment.studentId);
        return [payment.date, student?.name || "", classById(student?.classId)?.name || "", payment.type === "advance" ? t("advance") : t("tuition"), "", payment.amount, methodLabel(payment.method), payment.reference];
      }), ...state.expenses.filter((expense) => dateInPeriod(expense.date, exportFrom, exportTo)).map((expense) => [expense.date, "", "", expense.description, t(expense.category), expense.amount, "", ""])]
        .map((row) => row.map((field) => `"${String(field ?? "").replaceAll('"', '""')}"`).join(",")).join("\r\n");
      const blob = new Blob(["\ufeff", lines], { type: "text/csv;charset=utf-8" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.href = url; link.download = `rapport-financier-${exportFrom}-${exportTo}.csv`; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 0);
      return;
    }
    if (action === "receipt") return printReceipt(target.dataset.id);
    if (action === "close-modal") { if (modal?.forced) return; modal = null; return render(); }
    if (action === "backdrop" && event.target === target) { if (modal?.forced) return; modal = null; return render(); }
    if (action === "delete-class" && isManager()) {
      const classId = target.dataset.id;
      if (state.students.some((student) => student.classId === classId)) return toast(lang === "fr" ? "Cette classe contient des élèves et ne peut pas être supprimée." : "يحتوي هذا القسم على تلاميذ ولا يمكن حذفه.");
      if (!window.confirm(t("confirmDelete"))) return;
      state.classes = state.classes.filter((item) => item.id !== classId); save(); return render();
    }
    if (action === "delete-document" && isManager()) {
      if (!window.confirm(t("confirmDelete"))) return;
      state.documents = state.documents.filter((item) => item.id !== target.dataset.id); save(); toast(t("deleted")); return render();
    }
  });

  app.addEventListener("input", (event) => {
    if (event.target.id === "student-search" || event.target.id === "payment-search" || event.target.id === "archive-search") {
      const focusedId = event.target.id;
      const start = event.target.selectionStart;
      query = event.target.value;
      render();
      const next = app.querySelector(`#${focusedId}`);
      next?.focus();
      next?.setSelectionRange(start, start);
    }
    if (event.target.id === "payment-student") {
      const selected = studentById(event.target.value);
      const amountInput = app.querySelector('[name="amount"]');
      if (amountInput && app.querySelector("#payment-type")?.value !== "advance") amountInput.max = selected ? balanceFor(selected) : 0;
      const hint = app.querySelector("#remaining-hint");
      if (hint) hint.textContent = `${t("remaining")}: ${money(selected ? balanceFor(selected) : 0)}`;
    }
  });

  app.addEventListener("change", (event) => {
    if (event.target.id === "class-filter") { selectedClass = event.target.value; return render(); }
    if (event.target.id === "method-filter") { selectedMethod = event.target.value; return render(); }
    if (event.target.id === "category-filter") { selectedCategory = event.target.value; return render(); }
    if (event.target.id === "report-from") { reportFrom = event.target.value; return render(); }
    if (event.target.id === "report-to") { reportTo = event.target.value; return render(); }
    if (event.target.id === "report-student") { selectedStudent = event.target.value; return render(); }
    if (event.target.id === "report-class") { reportClass = event.target.value; return render(); }
    if (event.target.id === "payment-type") {
      const amountInput = app.querySelector('[name="amount"]');
      const student = studentById(app.querySelector("#payment-student")?.value);
      if (amountInput) {
        if (event.target.value === "advance") amountInput.removeAttribute("max");
        else if (student) amountInput.max = balanceFor(student);
      }
    }
    if (event.target.id === "backup-file" && isManager()) {
      const file = event.target.files?.[0];
      if (!file) return;
      void file.text().then((text) => {
        const parsed = JSON.parse(text);
        if (!validBackup(parsed)) return toast(t("backupInvalid"));
        if (!window.confirm(t("importWarning"))) return;
        state = normalizeState(parsed.data);
        modal = null;
        save(); render(); toast(t("backupImported"));
      }).catch((error) => {
        console.error("Could not import the selected backup.", error);
        toast(t("backupInvalid"));
      });
    }
  });

  app.addEventListener("submit", async (event) => {
    const form = event.target;
    if (!["student-form", "class-form", "payment-form", "expense-form", "document-form"].includes(form.id)) return;
    event.preventDefault();
    if (!isManager()) return;
    const values = new FormData(form);
    if (form.id === "student-form") {
      const studentData = {
        name: String(values.get("name")).trim(),
        classId: String(values.get("classId")),
        guardian: String(values.get("guardian") || "").trim(),
        phone: String(values.get("phone") || "").trim(),
        fee: Number(values.get("monthlyFee")),
        monthlyFee: Number(values.get("monthlyFee")),
        transportFee: Number(values.get("transportFee") || 0),
        massar: String(values.get("massar") || "").trim(),
        address: String(values.get("address") || "").trim(),
        dueDate: String(values.get("dueDate") || ""),
        note: String(values.get("note") || "").trim()
      };
      if (!studentData.name || !state.classes.some((item) => item.id === studentData.classId) || !Number.isFinite(studentData.fee) || studentData.fee < 0 || !Number.isFinite(studentData.transportFee) || studentData.transportFee < 0) return toast(t("required"));
      const existing = modal.id && state.students.find((student) => student.id === modal.id);
      if (existing) Object.assign(existing, studentData);
      else state.students.push({ id: id("s"), ...studentData });
      save(); modal = null; toast(t("saved")); return render();
    }
    if (form.id === "class-form") {
      const classData = { name: String(values.get("name")).trim(), teacher: String(values.get("teacher") || "").trim() };
      if (!classData.name) return toast(t("required"));
      const existing = modal.id && classById(modal.id);
      if (existing) Object.assign(existing, classData);
      else state.classes.push({ id: id("c"), ...classData });
      save(); modal = null; toast(t("saved")); return render();
    }
    if (form.id === "payment-form") {
      const student = studentById(String(values.get("studentId")));
      const amount = Number(values.get("amount"));
      if (!student || !Number.isFinite(amount) || amount <= 0) return toast(t("required"));
      const type = String(values.get("type")) === "advance" ? "advance" : "tuition";
      if (type !== "advance" && amount > balanceFor(student)) return toast(t("paymentExceeds"));
      const payment = { id: id("p"), studentId: student.id, amount, type, recordedBy: currentUser.name, date: String(values.get("date")), method: String(values.get("method")), note: String(values.get("note") || "").trim(), reference: `AT-${new Date().getFullYear()}-${String(state.payments.length + 1).padStart(4, "0")}` };
      state.payments.push(payment); save(); modal = null; render(); toast(t("registered")); return;
    }
    if (form.id === "expense-form") {
      const expenseData = {
        description: String(values.get("description") || "").trim(),
        category: String(values.get("category") || ""),
        amount: Number(values.get("amount")),
        date: String(values.get("date") || ""),
        note: String(values.get("note") || "").trim()
      };
      if (!expenseData.description || !expenseCategories.includes(expenseData.category) || !Number.isFinite(expenseData.amount) || expenseData.amount <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(expenseData.date)) return toast(t("required"));
      const existing = modal.id && state.expenses.find((expense) => expense.id === modal.id);
      if (existing) Object.assign(existing, expenseData);
      else state.expenses.push({ id: id("e"), ...expenseData, recordedBy: currentUser.name });
      save(); modal = null; render(); toast(t(existing ? "expenseUpdated" : "expenseSaved")); return;
    }
    if (form.id === "document-form") {
      const file = form.querySelector('[name="file"]').files?.[0];
      state.documents.push({ id: id("d"), title: String(values.get("title")).trim(), studentId: String(values.get("studentId") || ""), category: String(values.get("category")), date: String(values.get("date")), note: String(values.get("note") || "").trim(), fileName: file?.name || "" });
      save(); modal = null; toast(t("documentSaved")); return render();
    }
  });

  app.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.forced) { modal = null; render(); }
  });

  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") { pendingPasswordSetup = true; renderSetPassword(); return; }
    if (event === "SIGNED_OUT") {
      clearTimeout(saveTimer);
      saveTimer = null;
      appReady = false;
      state = emptyState();
      serverVersion = null;
      role = "";
      currentUser = null;
      authSession = null;
      loadingUserId = "";
      render();
      return;
    }
    if (session?.user && !appReady) setTimeout(() => void loadAppForSession(session), 0);
  });

  render();
  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) throw error;
    if (data.session) return loadAppForSession(data.session);
  }).catch((error) => {
    console.error("Could not restore the Supabase session.", error);
    if (!pendingPasswordSetup) loginNotice = t("authFailure");
    render();
  });
})();
