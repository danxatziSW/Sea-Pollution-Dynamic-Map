const stationData = [
    {
        "name": "Φελλός_Άνδρου (S. Aegean)",
        "lat": 37.89603,
        "lng": 24.71101,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Πέτρος_Άνδρου (S. Aegean)",
        "lat": 37.8782,
        "lng": 24.7536,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ"
    },
    {
        "name": "Χρυσή_Άμμος_Άνδρου (S. Aegean)",
        "lat": 37.8755,
        "lng": 24.7584,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ"
    },
    {
        "name": "Μπατσί_Άνδρου (S. Aegean)",
        "lat": 37.8584,
        "lng": 24.785,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δελαβόγια_Άνδρου (S. Aegean)",
        "lat": 37.848,
        "lng": 24.7905,
        "pollution": 0.26,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόρθι_Άνδρου (S. Aegean)",
        "lat": 37.7692,
        "lng": 24.9537,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραπόρτι_Άνδρου (S. Aegean)",
        "lat": 37.83637,
        "lng": 24.94176,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νειμπορειό_Άνδρου (S. Aegean)",
        "lat": 37.8422,
        "lng": 24.935,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρι_Θήρας (S. Aegean)",
        "lat": 36.3765,
        "lng": 25.4863,
        "pollution": 0.42,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ (ΠΙΘΑΝΗ ΡΥΠΑΝΣΗ ΑΠΟ ΒΡΟΧΟΠΤΩΣΗ ΤΗΝ ΠΡΟΗΓΟΥΜΕΝΗ ΗΜΕΡΑ), ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ"
    },
    {
        "name": "Μονόλιθος_Θήρας (S. Aegean)",
        "lat": 36.4123,
        "lng": 25.48341,
        "pollution": 0.48,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ (ΠΙΘΑΝΗ ΡΥΠΑΝΣΗ ΑΠΟ ΒΡΟΧΟΠΤΩΣΗ ΤΗΝ ΠΡΟΗΓΟΥΜΕΝΗ ΗΜΕΡΑ), ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Αμμούδι_Θήρας (S. Aegean)",
        "lat": 36.4606,
        "lng": 25.37053,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ, ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ"
    },
    {
        "name": "Βλυχάδα_Θήρας (S. Aegean)",
        "lat": 36.33862,
        "lng": 25.432,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ (ΕΛΑΦΡΑ ΘΟΛΟΥΡΑ ΚΑΙ ΠΙΘΑΝΗ ΡΥΠΑΝΣΗ ΑΠΟ ΒΡΟΧΟΠΤΩΣΗ ΤΗΝ ΠΡΟΗΓΟΥΜΕΝΗ ΗΜΕΡΑ), ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ"
    },
    {
        "name": "Περίσσα_1_Θήρας (S. Aegean)",
        "lat": 36.3391,
        "lng": 25.4538,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ (ΠΙΘΑΝΗ ΡΥΠΑΝΣΗ ΑΠΟ ΒΡΟΧΟΠΤΩΣΗ ΤΗΝ ΠΡΟΗΓΟΥΜΕΝΗ ΗΜΕΡΑ), ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ"
    },
    {
        "name": "Περίσσα_2_Θήρας (S. Aegean)",
        "lat": 36.34974,
        "lng": 25.47004,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουλούκι_Λέρου (S. Aegean)",
        "lat": 37.12657,
        "lng": 26.84475,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξηρόκαμπος_Λέρου (S. Aegean)",
        "lat": 37.1086,
        "lng": 26.8694,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βρωμόλιθος_Λέρου (S. Aegean)",
        "lat": 37.14571,
        "lng": 26.85997,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παντέλι_Λέρου (S. Aegean)",
        "lat": 37.1497,
        "lng": 26.8619,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Λέρου (S. Aegean)",
        "lat": 37.15705,
        "lng": 26.84933,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριθώνιο_Λέρου (S. Aegean)",
        "lat": 37.15674,
        "lng": 26.84251,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλίντα_Λέρου (S. Aegean)",
        "lat": 37.16249,
        "lng": 26.83595,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γούρνα_–_Δρυμώνας_Λέρου (S. Aegean)",
        "lat": 37.14715,
        "lng": 26.831,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Πλεφούτι_Λέρου (S. Aegean)",
        "lat": 37.18853,
        "lng": 26.81606,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απέλλα_Καρπάθου (S. Aegean)",
        "lat": 35.6025,
        "lng": 27.1594,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πηγάδια_Καρπάθου (S. Aegean)",
        "lat": 35.50978,
        "lng": 27.20644,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Νικόλαος_Φοινίκι_Καρπάθου (S. Aegean)",
        "lat": 35.4918,
        "lng": 27.11712,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Καρπάθου (S. Aegean)",
        "lat": 35.45388,
        "lng": 27.16655,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμωπή_Καρπάθου (S. Aegean)",
        "lat": 35.47262,
        "lng": 27.19413,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Διαφάνι_Καρπάθου (S. Aegean)",
        "lat": 35.75662,
        "lng": 27.21003,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εμπορειός_Κάσου (S. Aegean)",
        "lat": 35.41673,
        "lng": 26.93113,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Κούνδουρου_Κέας (S. Aegean)",
        "lat": 37.5807,
        "lng": 24.2787,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ποίσσες_Κέας (S. Aegean)",
        "lat": 37.59981,
        "lng": 24.2766,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Λιβάδι_Κέας (S. Aegean)",
        "lat": 37.65815,
        "lng": 24.31457,
        "pollution": 0.65,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Γιαλισκάρι_Κέας (S. Aegean)",
        "lat": 37.66249,
        "lng": 24.32136,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Οτζιάς_Κέας (S. Aegean)",
        "lat": 37.67483,
        "lng": 24.35047,
        "pollution": 0.4,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Σπαθί_Κέας (S. Aegean)",
        "lat": 37.6466,
        "lng": 24.4017,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χιβαδολίμνη_Μήλου (S. Aegean)",
        "lat": 36.6892,
        "lng": 24.4456,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ.ΔΙΑΥΓΗ"
    },
    {
        "name": "Παπικίνου_Μήλου (S. Aegean)",
        "lat": 36.72133,
        "lng": 24.45856,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ.ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΓΑΛΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Λαγκάδα_Μήλου (S. Aegean)",
        "lat": 36.72481,
        "lng": 24.44164,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ.ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Πλαθένια_Μήλου (S. Aegean)",
        "lat": 36.7543,
        "lng": 24.4127,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ.ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΓΑΛΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Πολλώνια_Μήλου (S. Aegean)",
        "lat": 36.7672,
        "lng": 24.5266,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ.ΔΙΑΥΓΗ"
    },
    {
        "name": "Παλαιοχώρι_Μήλου (S. Aegean)",
        "lat": 36.67479,
        "lng": 24.51858,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ.ΘΟΛΑ"
    },
    {
        "name": "Αγία_Κυριακή_Μήλου (S. Aegean)",
        "lat": 36.66992,
        "lng": 24.49687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ.ΔΙΑΥΓΗ"
    },
    {
        "name": "Προβατάς_Μήλου (S. Aegean)",
        "lat": 36.66954,
        "lng": 24.44759,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ.ΘΟΛΑ"
    },
    {
        "name": "Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14655,
        "lng": 24.51806,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβαδάκια_Σερίφου (S. Aegean)",
        "lat": 37.13938,
        "lng": 24.51525,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γάνεμα_Σερίφου (S. Aegean)",
        "lat": 37.13712,
        "lng": 24.46259,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουταλάς_Σερίφου (S. Aegean)",
        "lat": 37.1377,
        "lng": 24.4559,
        "pollution": 0.91,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέγα_Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14063,
        "lng": 24.43133,
        "pollution": 0.15,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αβέσαλος_Σερίφου (S. Aegean)",
        "lat": 37.16192,
        "lng": 24.43633,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Συκαμιά_Σερίφου (S. Aegean)",
        "lat": 37.19652,
        "lng": 24.47432,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σερίφου (S. Aegean)",
        "lat": 37.20371,
        "lng": 24.51253,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Σερίφου (S. Aegean)",
        "lat": 37.16115,
        "lng": 24.52299,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Σερίφου (S. Aegean)",
        "lat": 37.15566,
        "lng": 24.53234,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χρυσοπηγή_Σίφνου (S. Aegean)",
        "lat": 36.9392,
        "lng": 24.7451,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σίφνου (S. Aegean)",
        "lat": 36.93099,
        "lng": 24.72862,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ,ΕΚΤΑΚΤΑ ΠΕΡΙΣΤΑΤΙΚΑ (ΕΡΓΑΣΙΕΣ ΣΤΗΝ ΑΚΤΗ ΜΕΤΑΦΟΡΑΣ ΑΜΜΟΥ)"
    },
    {
        "name": "Βαθύ_Σίφνου (S. Aegean)",
        "lat": 36.93286,
        "lng": 24.68796,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ"
    },
    {
        "name": "Καμάρες_Σίφνου (S. Aegean)",
        "lat": 36.9899,
        "lng": 24.67757,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ"
    },
    {
        "name": "Χερσόνησος_Σίφνου (S. Aegean)",
        "lat": 37.0341,
        "lng": 24.65101,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ"
    },
    {
        "name": "Αγράρι_Μυκόνου (S. Aegean)",
        "lat": 37.42074,
        "lng": 25.38326,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ελιά_Μυκόνου (S. Aegean)",
        "lat": 37.4223,
        "lng": 25.3902,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλό_Λιβάδι_Μυκόνου (S. Aegean)",
        "lat": 37.4339,
        "lng": 25.40708,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαφάτη_Μυκόνου (S. Aegean)",
        "lat": 37.4418,
        "lng": 25.4223,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μυκόνου (S. Aegean)",
        "lat": 37.4691,
        "lng": 25.3182,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Ορνός_Μυκόνου (S. Aegean)",
        "lat": 37.42248,
        "lng": 25.32337,
        "pollution": 0.93,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_1_Μυκόνου (S. Aegean)",
        "lat": 37.41394,
        "lng": 25.34419,
        "pollution": 0.72,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_2_Μυκόνου (S. Aegean)",
        "lat": 37.4091,
        "lng": 25.3481,
        "pollution": 0.68,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαρού_Μυκόνου (S. Aegean)",
        "lat": 37.4154,
        "lng": 25.3376,
        "pollution": 0.51,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράγκα_Μυκόνου (S. Aegean)",
        "lat": 37.40768,
        "lng": 25.34937,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαμοπόδι_Μυκόνου (S. Aegean)",
        "lat": 37.41,
        "lng": 25.35679,
        "pollution": 0.36,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλιντρί_Μυκόνου (S. Aegean)",
        "lat": 37.41466,
        "lng": 25.36904,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριός_Πάρου (S. Aegean)",
        "lat": 37.09671,
        "lng": 25.14178,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Πάρου (S. Aegean)",
        "lat": 37.09393,
        "lng": 25.15473,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παροικιά_Πάρου (S. Aegean)",
        "lat": 37.08214,
        "lng": 25.14548,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράσπορος_Πάρου (S. Aegean)",
        "lat": 37.0756,
        "lng": 25.1342,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαραλυκή_Αντιπάρου (S. Aegean)",
        "lat": 37.03611,
        "lng": 25.0829,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Πάρου (S. Aegean)",
        "lat": 37.03177,
        "lng": 25.09769,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Πάρου (S. Aegean)",
        "lat": 36.99653,
        "lng": 25.13634,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φάραγγας_Πάρου (S. Aegean)",
        "lat": 36.98623,
        "lng": 25.15578,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δρυός_Πάρου (S. Aegean)",
        "lat": 37.00226,
        "lng": 25.22749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μάρπησσα_Πάρου (S. Aegean)",
        "lat": 37.01039,
        "lng": 25.24173,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσερδάκια_Πάρου (S. Aegean)",
        "lat": 37.015,
        "lng": 25.2502,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Μάρπησσας_Πάρου (S. Aegean)",
        "lat": 37.02771,
        "lng": 25.25187,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λογαράς_Πάρου (S. Aegean)",
        "lat": 37.0332,
        "lng": 25.2556,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Λιβάδι_Πάρου (S. Aegean)",
        "lat": 37.03566,
        "lng": 25.2589,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σάντα_Μαρία_Πάρου (S. Aegean)",
        "lat": 37.13115,
        "lng": 25.27723,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολυμπήθρες_Πάρου (S. Aegean)",
        "lat": 37.1291,
        "lng": 25.2153,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μοναστήρι__(Αη_Γιάννης_Δέτης)_Πάρου (S. Aegean)",
        "lat": 37.14634,
        "lng": 25.22474,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Ιητών (S. Aegean)",
        "lat": 36.73678,
        "lng": 25.365,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Θεοδότη_Ιητών (S. Aegean)",
        "lat": 36.75388,
        "lng": 25.32804,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Φανάρι_Ιητών (S. Aegean)",
        "lat": 36.70389,
        "lng": 25.386,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάλαμος_Ιητών (S. Aegean)",
        "lat": 36.6937,
        "lng": 25.3805,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_Ανατολικά_Ιητών (S. Aegean)",
        "lat": 36.65768,
        "lng": 25.37262,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_2_Ιητών (S. Aegean)",
        "lat": 36.65912,
        "lng": 25.36922,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_1_Ιητών (S. Aegean)",
        "lat": 36.65774,
        "lng": 25.36511,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μυλοπότας_Ιητών (S. Aegean)",
        "lat": 36.71151,
        "lng": 25.29546,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κουμπάρα_Ιητών (S. Aegean)",
        "lat": 36.72518,
        "lng": 25.25589,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τζαμαρία_Ιητών (S. Aegean)",
        "lat": 36.72437,
        "lng": 25.26453,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Ίου_Ιητών (S. Aegean)",
        "lat": 36.72539,
        "lng": 25.27292,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλοπρόνοια_Σικίνου (S. Aegean)",
        "lat": 36.6762,
        "lng": 25.1436,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καραβοστάσι_Φολεγάνδρου (S. Aegean)",
        "lat": 36.6154,
        "lng": 24.9482,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ, ΔΙΑΥΓΗ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ, ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ"
    },
    {
        "name": "Αγκάλη_Φολεγάνδρου (S. Aegean)",
        "lat": 36.63085,
        "lng": 24.89396,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ, ΔΙΑΥΓΗ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ, ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ"
    },
    {
        "name": "Άγιος_Κωνσταντίνος_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5281,
        "lng": 26.3533,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τζανάκι_–_Στεφανίδα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.53997,
        "lng": 26.34035,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λειβάδι_–_Πλύστρες_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5425,
        "lng": 26.3431,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέρα_Γιαλός_Αστυπαλαίας (S. Aegean)",
        "lat": 36.54881,
        "lng": 26.35312,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_2_Αστυπαλαίας (S. Aegean)",
        "lat": 36.56079,
        "lng": 26.35451,
        "pollution": 0.22,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτεζάνα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5758,
        "lng": 26.3844,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοίνωντας_Αστυπαλαίας (S. Aegean)",
        "lat": 36.57651,
        "lng": 26.39142,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Κύθνου (S. Aegean)",
        "lat": 37.46162,
        "lng": 24.43371,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλη_Ποτάμια_Κύθνου (S. Aegean)",
        "lat": 37.4597,
        "lng": 24.42909,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοινάρι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44502,
        "lng": 24.4267,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44159,
        "lng": 24.4258,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόκριση_Κύθνου (S. Aegean)",
        "lat": 37.4141,
        "lng": 24.37898,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέριχας_Κύθνου (S. Aegean)",
        "lat": 37.38857,
        "lng": 24.39688,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κανάλα_Κύθνου (S. Aegean)",
        "lat": 37.34634,
        "lng": 24.43193,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Ψάθη_Κιμώλου (S. Aegean)",
        "lat": 36.78584,
        "lng": 24.57815,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ"
    },
    {
        "name": "Μπονάτσα_Κιμώλου (S. Aegean)",
        "lat": 36.77588,
        "lng": 24.55013,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Αλυκή_Κιμώλου (S. Aegean)",
        "lat": 36.77735,
        "lng": 24.55759,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Καλαμίτσι_Κιμώλου (S. Aegean)",
        "lat": 36.77429,
        "lng": 24.54621,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Δέκας_Κιμώλου (S. Aegean)",
        "lat": 36.7851,
        "lng": 24.5312,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ"
    },
    {
        "name": "Γούπα_Κιμώλου (S. Aegean)",
        "lat": 36.79008,
        "lng": 24.58181,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Κλήμα_Κιμώλου (S. Aegean)",
        "lat": 36.79943,
        "lng": 24.5899,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΡΥΠΑΝΣΗ ΑΠΌ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ, ΠΑΡΟΥΣΙΑ ΜΙΚΡΗΣ ΠΟΣΟΤΗΤΑΣ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Πράσσα_Κιμώλου (S. Aegean)",
        "lat": 36.8245,
        "lng": 24.6003,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Εννιάς_Κιμώλου (S. Aegean)",
        "lat": 36.77711,
        "lng": 24.56718,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Άγιος_Παύλος_Αμοργού (S. Aegean)",
        "lat": 36.87892,
        "lng": 25.93107,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτέζη_Αμοργού (S. Aegean)",
        "lat": 36.83604,
        "lng": 25.85338,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξυλοκερατιδίο_Αμοργού (S. Aegean)",
        "lat": 36.82948,
        "lng": 25.86592,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κάτω_Ακρωτήρι_Αμοργού (S. Aegean)",
        "lat": 36.82658,
        "lng": 25.85745,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Καλοταρίτισσα_Αμοργού (S. Aegean)",
        "lat": 36.79318,
        "lng": 25.74338,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Αιγιάλης_Αμοργού (S. Aegean)",
        "lat": 36.90456,
        "lng": 25.97747,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ερμούπολη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4424,
        "lng": 24.9461,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3-4 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Αστέρια_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4466,
        "lng": 24.9474,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3-4 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Δελφίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.45846,
        "lng": 24.89792,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Κίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.44623,
        "lng": 24.90012,
        "pollution": 0.43,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλισσάς_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.42169,
        "lng": 24.8776,
        "pollution": 0.15,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαχνό_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.393,
        "lng": 24.8842,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (4-5 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (4-5 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γιάννης_Τήνου (S. Aegean)",
        "lat": 37.53382,
        "lng": 25.21932,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΜΕΓΑΛΗΣ ΠΟΣΟΤΗΤΑΣ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Άγιος_Σώστης_Τήνου (S. Aegean)",
        "lat": 37.53147,
        "lng": 25.21032,
        "pollution": 0.76,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Φωκάς_Τήνου (S. Aegean)",
        "lat": 37.5307,
        "lng": 25.1791,
        "pollution": 0.29,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλάμια_Τήνου (S. Aegean)",
        "lat": 37.54058,
        "lng": 25.15439,
        "pollution": 0.47,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Σταυρός_Τήνου (S. Aegean)",
        "lat": 37.54512,
        "lng": 25.14902,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΘΟΛΑ"
    },
    {
        "name": "Κιόνια_Τήνου (S. Aegean)",
        "lat": 37.5519,
        "lng": 25.14,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ)"
    },
    {
        "name": "Άγιος_Ρωμανός_Τήνου (S. Aegean)",
        "lat": 37.57195,
        "lng": 25.1101,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Ιστερνιών_Τήνου (S. Aegean)",
        "lat": 37.61451,
        "lng": 25.0434,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΜΙΚΡΗΣ ΠΟΣΟΤΗΤΑΣ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ"
    },
    {
        "name": "Άγιος_Πέτρος_Τήνου (S. Aegean)",
        "lat": 37.5877,
        "lng": 25.0841,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλύβια_Τήνου (S. Aegean)",
        "lat": 37.5915,
        "lng": 25.0734,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Γιαννάκη_Τήνου (S. Aegean)",
        "lat": 37.59538,
        "lng": 25.06749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Μικρή_Κολυμπήθρα_Τήνου (S. Aegean)",
        "lat": 37.6309,
        "lng": 25.1452,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καβαλουρκό_Τήνου (S. Aegean)",
        "lat": 37.65948,
        "lng": 25.06085,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ)"
    },
    {
        "name": "Κλεισίδι_Ανάφης (S. Aegean)",
        "lat": 36.34455,
        "lng": 25.77716,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρούκουνας_Ανάφης (S. Aegean)",
        "lat": 36.3472,
        "lng": 25.79607,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Ρίβα_Θηρασιάς_Θήρας (S. Aegean)",
        "lat": 36.4539,
        "lng": 25.3436,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόλλων_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.17986,
        "lng": 25.55234,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μουτσούνα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07792,
        "lng": 25.58692,
        "pollution": 0.33,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγιάσσος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.96564,
        "lng": 25.42549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΒΡΟΧΗ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Λιόφαγος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02164,
        "lng": 25.3718,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02739,
        "lng": 25.37009,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.06829,
        "lng": 25.35549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Προκόπιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07386,
        "lng": 25.35087,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0987,
        "lng": 25.375,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Βίντζι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.10799,
        "lng": 25.37404,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κέδρος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09767,
        "lng": 25.8035,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σταυρός_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09988,
        "lng": 25.79601,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσιγούρη_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86502,
        "lng": 25.51659,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Άμμος_Μερσίνι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.8726,
        "lng": 25.51016,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Ηρακλειάς_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86214,
        "lng": 25.46931,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόρι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.945,
        "lng": 25.6207,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φανό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9359,
        "lng": 25.61615,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατιά_Πούντα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93634,
        "lng": 25.61986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λουτρό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9315,
        "lng": 25.5963,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93155,
        "lng": 25.60261,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αζόλιμνος_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4105,
        "lng": 24.96419,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ (2-3 BF),ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Φάμπρικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39214,
        "lng": 24.95303,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ (3-4 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάρη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38977,
        "lng": 24.94531,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΒΡΟΧΗ,ΑΕΡΑΣ (3-4 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάρη_–_Αχλάδι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38803,
        "lng": 24.94102,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ (3-4 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγκαθωπές_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3852,
        "lng": 24.881,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3-4 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόμητο_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.37692,
        "lng": 24.88273,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (4-5 BF),ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Μέγας_Γιαλός_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3787,
        "lng": 24.90943,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3-4 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Αργινώντα_Καλυμνίων (S. Aegean)",
        "lat": 37.0151,
        "lng": 26.9676,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Εμπορειός_Καλυμνίων (S. Aegean)",
        "lat": 37.04605,
        "lng": 26.92937,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Θέρμα_Καλυμνίων (S. Aegean)",
        "lat": 36.93882,
        "lng": 26.98734,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καντούνι_Καλυμνίων (S. Aegean)",
        "lat": 36.97013,
        "lng": 26.93423,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Μασούρι_Μυρτιών_Καλυμνίων (S. Aegean)",
        "lat": 36.9975,
        "lng": 26.93518,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Μυρτιές_Καλυμνίων (S. Aegean)",
        "lat": 36.98971,
        "lng": 26.93102,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Τέλενδος_Καλυμνίων (S. Aegean)",
        "lat": 36.9997,
        "lng": 26.92306,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Νήσος_Ψέριμος_Καλυμνίων (S. Aegean)",
        "lat": 36.93278,
        "lng": 27.13332,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιεντού_Λειψών (S. Aegean)",
        "lat": 37.29757,
        "lng": 26.76388,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγριολίβαδο_Πάτμου (S. Aegean)",
        "lat": 37.3417,
        "lng": 26.55568,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Βάγια_Πάτμου (S. Aegean)",
        "lat": 37.34983,
        "lng": 26.57357,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γροίκος_Πάτμου (S. Aegean)",
        "lat": 37.30267,
        "lng": 26.56095,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάμπος_Πάτμου (S. Aegean)",
        "lat": 37.35069,
        "lng": 26.56664,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μελόι_Πάτμου (S. Aegean)",
        "lat": 37.3306,
        "lng": 26.5547,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Νήσος_Μαράθι_Πάτμου (S. Aegean)",
        "lat": 37.36722,
        "lng": 26.72549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέτρα_Πάτμου (S. Aegean)",
        "lat": 37.2944,
        "lng": 26.5606,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σκάλα_Πάτμου (S. Aegean)",
        "lat": 37.3258,
        "lng": 26.5433,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Πάτμου (S. Aegean)",
        "lat": 37.27942,
        "lng": 26.54536,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_1_Κω (S. Aegean)",
        "lat": 36.8806,
        "lng": 27.1453,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_2_Κω (S. Aegean)",
        "lat": 36.8903,
        "lng": 27.1831,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Άκρο_Χελώνας_Κω (S. Aegean)",
        "lat": 36.7567,
        "lng": 27.1008,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βουνό_Κω (S. Aegean)",
        "lat": 36.8114,
        "lng": 27.1806,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γουρνιάτης_Κω (S. Aegean)",
        "lat": 36.75784,
        "lng": 27.11132,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καρδάμαινα_Κω (S. Aegean)",
        "lat": 36.77991,
        "lng": 27.14237,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαστιχάρι_Κω (S. Aegean)",
        "lat": 36.8489,
        "lng": 27.07397,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΓΑΛΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Παράδεισος_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.76083,
        "lng": 27.00829,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Σκέθριο_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.73497,
        "lng": 26.97198,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Τρούλλος_Κω (S. Aegean)",
        "lat": 36.8606,
        "lng": 27.1114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Άγιος_Φωκάς_Κω (S. Aegean)",
        "lat": 36.8589,
        "lng": 27.3542,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Ακταίον_Κω (S. Aegean)",
        "lat": 36.88789,
        "lng": 27.30578,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Αναβόλια_Κω (S. Aegean)",
        "lat": 36.8867,
        "lng": 27.3081,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΓΑΛΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Κρητικά_1_Κω (S. Aegean)",
        "lat": 36.9108,
        "lng": 27.2828,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κρητικά_2_Κω (S. Aegean)",
        "lat": 36.9019,
        "lng": 27.2856,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Πευκοκεφαλή_1_Κω (S. Aegean)",
        "lat": 36.8742,
        "lng": 27.3517,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πευκοκεφαλή_2_Κω (S. Aegean)",
        "lat": 36.8772,
        "lng": 27.3494,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαλίδι_Κω (S. Aegean)",
        "lat": 36.88622,
        "lng": 27.33062,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιές_Νισύρου (S. Aegean)",
        "lat": 36.6006,
        "lng": 27.2019,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πάλοι_Νισύρου (S. Aegean)",
        "lat": 36.61835,
        "lng": 27.17334,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παχιά_Άμμος_Νισύρου (S. Aegean)",
        "lat": 36.59035,
        "lng": 27.20795,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χοχλάκι_Νισύρου (S. Aegean)",
        "lat": 36.60921,
        "lng": 27.12986,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μεγίστης (S. Aegean)",
        "lat": 36.165,
        "lng": 29.5983,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μανδράκι_Μεγίστης (S. Aegean)",
        "lat": 36.14752,
        "lng": 29.59891,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Ρω_Μεγίστης (S. Aegean)",
        "lat": 36.1531,
        "lng": 29.5053,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Μεγίστης (S. Aegean)",
        "lat": 36.15888,
        "lng": 29.59582,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Αγάθη_Ρόδου (S. Aegean)",
        "lat": 36.1756,
        "lng": 28.0986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Στεγνά_Ρόδου (S. Aegean)",
        "lat": 36.20531,
        "lng": 28.13992,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσαμπίκα_Ρόδου (S. Aegean)",
        "lat": 36.229,
        "lng": 28.1491,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Χαράκι_Ρόδου (S. Aegean)",
        "lat": 36.1664,
        "lng": 28.0944,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_Ρόδου (S. Aegean)",
        "lat": 36.29156,
        "lng": 28.18095,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_–_Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.25659,
        "lng": 28.16776,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.2489,
        "lng": 28.1669,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ιξιά_1_Ρόδου (S. Aegean)",
        "lat": 36.42269,
        "lng": 28.19053,
        "pollution": 0.24,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ιξιά_2_Ρόδου (S. Aegean)",
        "lat": 36.425,
        "lng": 28.1944,
        "pollution": 0.29,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_1_Ρόδου (S. Aegean)",
        "lat": 36.4225,
        "lng": 28.1461,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_2_Ρόδου (S. Aegean)",
        "lat": 36.4194,
        "lng": 28.1767,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Αμμούδες_Ρόδου (S. Aegean)",
        "lat": 36.36851,
        "lng": 28.22299,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άντονι_Κουίν_Ρόδου (S. Aegean)",
        "lat": 36.3217,
        "lng": 28.2092,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βίγλα_Ρόδου (S. Aegean)",
        "lat": 36.3064,
        "lng": 28.1908,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καθαρά_Φαληρακίου_Ρόδου (S. Aegean)",
        "lat": 36.33361,
        "lng": 28.20818,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλλιθέα_Ρόδου (S. Aegean)",
        "lat": 36.3785,
        "lng": 28.23811,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόκκινα_–_Γούρνες_Ρόδου (S. Aegean)",
        "lat": 36.37657,
        "lng": 28.23749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαδικό_Ρόδου (S. Aegean)",
        "lat": 36.32024,
        "lng": 28.20553,
        "pollution": 0.4,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαντώματα_Ρόδου (S. Aegean)",
        "lat": 36.3297,
        "lng": 28.2114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαύρος_Κάβος_–_Αγκάλι_Ρόδου (S. Aegean)",
        "lat": 36.37392,
        "lng": 28.23228,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τραουνού_Ρόδου (S. Aegean)",
        "lat": 36.31,
        "lng": 28.1942,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_1_Ρόδου (S. Aegean)",
        "lat": 36.34439,
        "lng": 28.20541,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_2_Ρόδου (S. Aegean)",
        "lat": 36.3639,
        "lng": 28.2192,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_3_Ρόδου (S. Aegean)",
        "lat": 36.35906,
        "lng": 28.21441,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σορώνη_Ρόδου (S. Aegean)",
        "lat": 36.37145,
        "lng": 27.99917,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλήχα_Ρόδου (S. Aegean)",
        "lat": 36.1078,
        "lng": 28.06829,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γλύστρα_Ρόδου (S. Aegean)",
        "lat": 36.06581,
        "lng": 27.99549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_Ρόδου (S. Aegean)",
        "lat": 36.07588,
        "lng": 28.01868,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_3_Ρόδου (S. Aegean)",
        "lat": 36.06274,
        "lng": 27.99257,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλος_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.0956,
        "lng": 28.0858,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρός_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.08593,
        "lng": 28.0882,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πεύκοι_Ρόδου (S. Aegean)",
        "lat": 36.07064,
        "lng": 28.05183,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Καλάθου_–_Θολάρι_Ρόδου (S. Aegean)",
        "lat": 36.12678,
        "lng": 28.07079,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_1_Ρόδου (S. Aegean)",
        "lat": 36.0494,
        "lng": 27.9694,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_2_Ρόδου (S. Aegean)",
        "lat": 36.053,
        "lng": 27.9745,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γεννάδι_Ρόδου (S. Aegean)",
        "lat": 36.0194,
        "lng": 27.9294,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κιοτάρι_Ρόδου (S. Aegean)",
        "lat": 36.0428,
        "lng": 27.9492,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Λαχανιά_Ρόδου (S. Aegean)",
        "lat": 35.9575,
        "lng": 27.8839,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλημμύρι_Ρόδου (S. Aegean)",
        "lat": 35.92136,
        "lng": 27.84504,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πρασονήσι_Ρόδου (S. Aegean)",
        "lat": 35.88875,
        "lng": 27.7762,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάγιες_Ρόδου (S. Aegean)",
        "lat": 36.4092,
        "lng": 28.0886,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Θεολόγος_Ρόδου (S. Aegean)",
        "lat": 36.38741,
        "lng": 28.03425,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κρεμαστή_Ρόδου (S. Aegean)",
        "lat": 36.4186,
        "lng": 28.1167,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Ενυδρείου_1_Ρόδου (S. Aegean)",
        "lat": 36.44989,
        "lng": 28.21474,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ενυδρείου_2_Ρόδου (S. Aegean)",
        "lat": 36.456,
        "lng": 28.21906,
        "pollution": 0.32,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ενυδρείου_3_Ρόδου (S. Aegean)",
        "lat": 36.45342,
        "lng": 28.2248,
        "pollution": 0.49,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ζέφυρος_Ρόδου (S. Aegean)",
        "lat": 36.42885,
        "lng": 28.23475,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κρητικά_Ρόδου (S. Aegean)",
        "lat": 36.4317,
        "lng": 28.2008,
        "pollution": 0.3,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ρένη_Ρόδου (S. Aegean)",
        "lat": 36.40443,
        "lng": 28.2284,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_–_Καβουράκια_Ρόδου (S. Aegean)",
        "lat": 36.39834,
        "lng": 28.23213,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Σύμης (S. Aegean)",
        "lat": 36.6235,
        "lng": 27.87029,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Σύμης (S. Aegean)",
        "lat": 36.59816,
        "lng": 27.87114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Ν.Ο.Σ._Σύμης (S. Aegean)",
        "lat": 36.61853,
        "lng": 27.83829,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Νημπορειού_Σύμης (S. Aegean)",
        "lat": 36.62147,
        "lng": 27.82086,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαραθούντα_Σύμης (S. Aegean)",
        "lat": 36.56613,
        "lng": 27.86227,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νανού_Σύμης (S. Aegean)",
        "lat": 36.58244,
        "lng": 27.85952,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νότια_Ακτή_Πέδι_Σύμης (S. Aegean)",
        "lat": 36.61322,
        "lng": 27.85668,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέδι_Άγιος_Νικόλαος_Σύμης (S. Aegean)",
        "lat": 36.61479,
        "lng": 27.86873,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Έριστος_Τήλου (S. Aegean)",
        "lat": 36.43273,
        "lng": 27.3501,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Τήλου (S. Aegean)",
        "lat": 36.4122,
        "lng": 27.3897,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόνταμος_Χάλκης (S. Aegean)",
        "lat": 36.22225,
        "lng": 27.60498,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φελλός_Άνδρου (S. Aegean)",
        "lat": 37.89603,
        "lng": 24.71101,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Πέτρος_Άνδρου (S. Aegean)",
        "lat": 37.8782,
        "lng": 24.7536,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χρυσή_Άμμος_Άνδρου (S. Aegean)",
        "lat": 37.8755,
        "lng": 24.7584,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπατσί_Άνδρου (S. Aegean)",
        "lat": 37.8584,
        "lng": 24.785,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δελαβόγια_Άνδρου (S. Aegean)",
        "lat": 37.848,
        "lng": 24.7905,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόρθι_Άνδρου (S. Aegean)",
        "lat": 37.7692,
        "lng": 24.9537,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραπόρτι_Άνδρου (S. Aegean)",
        "lat": 37.83637,
        "lng": 24.94176,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νειμπορειό_Άνδρου (S. Aegean)",
        "lat": 37.8422,
        "lng": 24.935,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ποίσσες_Κέας (S. Aegean)",
        "lat": 37.59981,
        "lng": 24.2766,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδι_Κέας (S. Aegean)",
        "lat": 37.65815,
        "lng": 24.31457,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γιαλισκάρι_Κέας (S. Aegean)",
        "lat": 37.66249,
        "lng": 24.32136,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Οτζιάς_Κέας (S. Aegean)",
        "lat": 37.67483,
        "lng": 24.35047,
        "pollution": 0.21,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σπαθί_Κέας (S. Aegean)",
        "lat": 37.6466,
        "lng": 24.4017,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Κούνδουρου_Κέας (S. Aegean)",
        "lat": 37.5807,
        "lng": 24.2787,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλαθένια_Μήλου (S. Aegean)",
        "lat": 36.7543,
        "lng": 24.4127,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παπικίνου_Μήλου (S. Aegean)",
        "lat": 36.72133,
        "lng": 24.45856,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαγκάδα_Μήλου (S. Aegean)",
        "lat": 36.72481,
        "lng": 24.44164,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χιβαδολίμνη_Μήλου (S. Aegean)",
        "lat": 36.6892,
        "lng": 24.4456,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Προβατάς_Μήλου (S. Aegean)",
        "lat": 36.66954,
        "lng": 24.44759,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Κυριακή_Μήλου (S. Aegean)",
        "lat": 36.66992,
        "lng": 24.49687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παλαιοχώρι_Μήλου (S. Aegean)",
        "lat": 36.67479,
        "lng": 24.51858,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πολλώνια_Μήλου (S. Aegean)",
        "lat": 36.7672,
        "lng": 24.5266,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Σερίφου (S. Aegean)",
        "lat": 37.16115,
        "lng": 24.52299,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Σερίφου (S. Aegean)",
        "lat": 37.15566,
        "lng": 24.53234,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14655,
        "lng": 24.51806,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβαδάκια_Σερίφου (S. Aegean)",
        "lat": 37.13938,
        "lng": 24.51525,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γάνεμα_Σερίφου (S. Aegean)",
        "lat": 37.13712,
        "lng": 24.46259,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουταλάς_Σερίφου (S. Aegean)",
        "lat": 37.1377,
        "lng": 24.4559,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέγα_Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14063,
        "lng": 24.43133,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αβέσαλος_Σερίφου (S. Aegean)",
        "lat": 37.16192,
        "lng": 24.43633,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Συκαμιά_Σερίφου (S. Aegean)",
        "lat": 37.19652,
        "lng": 24.47432,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σερίφου (S. Aegean)",
        "lat": 37.20371,
        "lng": 24.51253,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χρυσοπηγή_Σίφνου (S. Aegean)",
        "lat": 36.9392,
        "lng": 24.7451,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σίφνου (S. Aegean)",
        "lat": 36.93099,
        "lng": 24.72862,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βαθύ_Σίφνου (S. Aegean)",
        "lat": 36.93286,
        "lng": 24.68796,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρες_Σίφνου (S. Aegean)",
        "lat": 36.9899,
        "lng": 24.67757,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χερσόνησος_Σίφνου (S. Aegean)",
        "lat": 37.0341,
        "lng": 24.65101,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριός_Πάρου (S. Aegean)",
        "lat": 37.09671,
        "lng": 25.14178,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Πάρου (S. Aegean)",
        "lat": 37.09393,
        "lng": 25.15473,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παροικιά_Πάρου (S. Aegean)",
        "lat": 37.08214,
        "lng": 25.14548,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Παράσπορος_Πάρου (S. Aegean)",
        "lat": 37.0756,
        "lng": 25.1342,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Πάρου (S. Aegean)",
        "lat": 37.03177,
        "lng": 25.09769,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαραλυκή_Αντιπάρου (S. Aegean)",
        "lat": 37.03611,
        "lng": 25.0829,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Πάρου (S. Aegean)",
        "lat": 36.99653,
        "lng": 25.13634,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φάραγγας_Πάρου (S. Aegean)",
        "lat": 36.98623,
        "lng": 25.15578,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δρυός_Πάρου (S. Aegean)",
        "lat": 37.00226,
        "lng": 25.22749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μάρπησσα_Πάρου (S. Aegean)",
        "lat": 37.01039,
        "lng": 25.24173,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσερδάκια_Πάρου (S. Aegean)",
        "lat": 37.015,
        "lng": 25.2502,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Μάρπησσας_Πάρου (S. Aegean)",
        "lat": 37.02771,
        "lng": 25.25187,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λογαράς_Πάρου (S. Aegean)",
        "lat": 37.0332,
        "lng": 25.2556,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Λιβάδι_Πάρου (S. Aegean)",
        "lat": 37.03566,
        "lng": 25.2589,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σάντα_Μαρία_Πάρου (S. Aegean)",
        "lat": 37.13115,
        "lng": 25.27723,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολυμπήθρες_Πάρου (S. Aegean)",
        "lat": 37.1291,
        "lng": 25.2153,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μοναστήρι__(Αη_Γιάννης_Δέτης)_Πάρου (S. Aegean)",
        "lat": 37.14634,
        "lng": 25.22474,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρι_Θήρας (S. Aegean)",
        "lat": 36.3765,
        "lng": 25.4863,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μονόλιθος_Θήρας (S. Aegean)",
        "lat": 36.4123,
        "lng": 25.48341,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Αμμούδι_Θήρας (S. Aegean)",
        "lat": 36.4606,
        "lng": 25.37053,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλυχάδα_Θήρας (S. Aegean)",
        "lat": 36.33862,
        "lng": 25.432,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Περίσσα_1_Θήρας (S. Aegean)",
        "lat": 36.3391,
        "lng": 25.4538,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Περίσσα_2_Θήρας (S. Aegean)",
        "lat": 36.34974,
        "lng": 25.47004,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Όρμος_Ίου_Ιητών (S. Aegean)",
        "lat": 36.72539,
        "lng": 25.27292,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Τζαμαρία_Ιητών (S. Aegean)",
        "lat": 36.72437,
        "lng": 25.26453,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Κουμπάρα_Ιητών (S. Aegean)",
        "lat": 36.72518,
        "lng": 25.25589,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Θεοδότη_Ιητών (S. Aegean)",
        "lat": 36.75388,
        "lng": 25.32804,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Ιητών (S. Aegean)",
        "lat": 36.73678,
        "lng": 25.365,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Φανάρι_Ιητών (S. Aegean)",
        "lat": 36.70389,
        "lng": 25.386,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάλαμος_Ιητών (S. Aegean)",
        "lat": 36.6937,
        "lng": 25.3805,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_Ανατολικά_Ιητών (S. Aegean)",
        "lat": 36.65768,
        "lng": 25.37262,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_2_Ιητών (S. Aegean)",
        "lat": 36.65912,
        "lng": 25.36922,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_1_Ιητών (S. Aegean)",
        "lat": 36.65774,
        "lng": 25.36511,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μυλοπότας_Ιητών (S. Aegean)",
        "lat": 36.71151,
        "lng": 25.29546,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Αλοπρόνοια_Σικίνου (S. Aegean)",
        "lat": 36.6762,
        "lng": 25.1436,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτεζάνα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5758,
        "lng": 26.3844,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοίνωντας_Αστυπαλαίας (S. Aegean)",
        "lat": 36.57651,
        "lng": 26.39142,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_2_Αστυπαλαίας (S. Aegean)",
        "lat": 36.56079,
        "lng": 26.35451,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέρα_Γιαλός_Αστυπαλαίας (S. Aegean)",
        "lat": 36.54881,
        "lng": 26.35312,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λειβάδι_–_Πλύστρες_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5425,
        "lng": 26.3431,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Κωνσταντίνος_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5281,
        "lng": 26.3533,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τζανάκι_–_Στεφανίδα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.53997,
        "lng": 26.34035,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουλούκι_Λέρου (S. Aegean)",
        "lat": 37.12657,
        "lng": 26.84475,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξηρόκαμπος_Λέρου (S. Aegean)",
        "lat": 37.1086,
        "lng": 26.8694,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βρωμόλιθος_Λέρου (S. Aegean)",
        "lat": 37.14571,
        "lng": 26.85997,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παντέλι_Λέρου (S. Aegean)",
        "lat": 37.1497,
        "lng": 26.8619,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Λέρου (S. Aegean)",
        "lat": 37.15705,
        "lng": 26.84933,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριθώνιο_Λέρου (S. Aegean)",
        "lat": 37.15674,
        "lng": 26.84251,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλίντα_Λέρου (S. Aegean)",
        "lat": 37.16249,
        "lng": 26.83595,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γούρνα_–_Δρυμώνας_Λέρου (S. Aegean)",
        "lat": 37.14715,
        "lng": 26.831,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Πλεφούτι_Λέρου (S. Aegean)",
        "lat": 37.18853,
        "lng": 26.81606,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Νικόλαος_Φοινίκι_Καρπάθου (S. Aegean)",
        "lat": 35.4918,
        "lng": 27.11712,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Άμμος_Καρπάθου (S. Aegean)",
        "lat": 35.45388,
        "lng": 27.16655,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμωπή_Καρπάθου (S. Aegean)",
        "lat": 35.47262,
        "lng": 27.19413,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πηγάδια_Καρπάθου (S. Aegean)",
        "lat": 35.50978,
        "lng": 27.20644,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απέλλα_Καρπάθου (S. Aegean)",
        "lat": 35.6025,
        "lng": 27.1594,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Διαφάνι_Καρπάθου (S. Aegean)",
        "lat": 35.75662,
        "lng": 27.21003,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εμπορειός_Κάσου (S. Aegean)",
        "lat": 35.41673,
        "lng": 26.93113,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ορνός_Μυκόνου (S. Aegean)",
        "lat": 37.42248,
        "lng": 25.32337,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαρού_Μυκόνου (S. Aegean)",
        "lat": 37.4154,
        "lng": 25.3376,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_1_Μυκόνου (S. Aegean)",
        "lat": 37.41394,
        "lng": 25.34419,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_2_Μυκόνου (S. Aegean)",
        "lat": 37.4091,
        "lng": 25.3481,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μυκόνου (S. Aegean)",
        "lat": 37.4691,
        "lng": 25.3182,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλιντρί_Μυκόνου (S. Aegean)",
        "lat": 37.41466,
        "lng": 25.36904,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαφάτη_Μυκόνου (S. Aegean)",
        "lat": 37.4418,
        "lng": 25.4223,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλό_Λιβάδι_Μυκόνου (S. Aegean)",
        "lat": 37.4339,
        "lng": 25.40708,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ελιά_Μυκόνου (S. Aegean)",
        "lat": 37.4223,
        "lng": 25.3902,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγράρι_Μυκόνου (S. Aegean)",
        "lat": 37.42074,
        "lng": 25.38326,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαμοπόδι_Μυκόνου (S. Aegean)",
        "lat": 37.41,
        "lng": 25.35679,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράγκα_Μυκόνου (S. Aegean)",
        "lat": 37.40768,
        "lng": 25.34937,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ερμούπολη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4424,
        "lng": 24.9461,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αστέρια_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4466,
        "lng": 24.9474,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δελφίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.45846,
        "lng": 24.89792,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.44623,
        "lng": 24.90012,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλισσάς_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.42169,
        "lng": 24.8776,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαχνό_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.393,
        "lng": 24.8842,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Κολυμπήθρα_Τήνου (S. Aegean)",
        "lat": 37.6309,
        "lng": 25.1452,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καβαλουρκό_Τήνου (S. Aegean)",
        "lat": 37.65948,
        "lng": 25.06085,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Όρμος_Ιστερνιών_Τήνου (S. Aegean)",
        "lat": 37.61451,
        "lng": 25.0434,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Η ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΩΝ)"
    },
    {
        "name": "Όρμος_Γιαννάκη_Τήνου (S. Aegean)",
        "lat": 37.59538,
        "lng": 25.06749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Καλύβια_Τήνου (S. Aegean)",
        "lat": 37.5915,
        "lng": 25.0734,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Πέτρος_Τήνου (S. Aegean)",
        "lat": 37.5877,
        "lng": 25.0841,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Ρωμανός_Τήνου (S. Aegean)",
        "lat": 37.57195,
        "lng": 25.1101,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Κιόνια_Τήνου (S. Aegean)",
        "lat": 37.5519,
        "lng": 25.14,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Σταυρός_Τήνου (S. Aegean)",
        "lat": 37.54512,
        "lng": 25.14902,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλάμια_Τήνου (S. Aegean)",
        "lat": 37.54058,
        "lng": 25.15439,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΩΝ)"
    },
    {
        "name": "Άγιος_Φωκάς_Τήνου (S. Aegean)",
        "lat": 37.5307,
        "lng": 25.1791,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Άγιος_Σώστης_Τήνου (S. Aegean)",
        "lat": 37.53147,
        "lng": 25.21032,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Άγιος_Γιάννης_Τήνου (S. Aegean)",
        "lat": 37.53382,
        "lng": 25.21932,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Αγκάλη_Φολεγάνδρου (S. Aegean)",
        "lat": 36.63085,
        "lng": 24.89396,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ, ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ "
    },
    {
        "name": "Καραβοστάσι_Φολεγάνδρου (S. Aegean)",
        "lat": 36.6154,
        "lng": 24.9482,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ, ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ "
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Κύθνου (S. Aegean)",
        "lat": 37.46162,
        "lng": 24.43371,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλη_Ποτάμια_Κύθνου (S. Aegean)",
        "lat": 37.4597,
        "lng": 24.42909,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοινάρι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44502,
        "lng": 24.4267,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44159,
        "lng": 24.4258,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόκριση_Κύθνου (S. Aegean)",
        "lat": 37.4141,
        "lng": 24.37898,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κανάλα_Κύθνου (S. Aegean)",
        "lat": 37.34634,
        "lng": 24.43193,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέριχας_Κύθνου (S. Aegean)",
        "lat": 37.38857,
        "lng": 24.39688,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλήμα_Κιμώλου (S. Aegean)",
        "lat": 36.79943,
        "lng": 24.5899,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Πράσσα_Κιμώλου (S. Aegean)",
        "lat": 36.8245,
        "lng": 24.6003,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εννιάς_Κιμώλου (S. Aegean)",
        "lat": 36.77711,
        "lng": 24.56718,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Κιμώλου (S. Aegean)",
        "lat": 36.77735,
        "lng": 24.55759,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπονάτσα_Κιμώλου (S. Aegean)",
        "lat": 36.77588,
        "lng": 24.55013,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαμίτσι_Κιμώλου (S. Aegean)",
        "lat": 36.77429,
        "lng": 24.54621,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δέκας_Κιμώλου (S. Aegean)",
        "lat": 36.7851,
        "lng": 24.5312,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Γούπα_Κιμώλου (S. Aegean)",
        "lat": 36.79008,
        "lng": 24.58181,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Ψάθη_Κιμώλου (S. Aegean)",
        "lat": 36.78584,
        "lng": 24.57815,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Αιγιάλης_Αμοργού (S. Aegean)",
        "lat": 36.90456,
        "lng": 25.97747,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Παύλος_Αμοργού (S. Aegean)",
        "lat": 36.87892,
        "lng": 25.93107,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλοταρίτισσα_Αμοργού (S. Aegean)",
        "lat": 36.79318,
        "lng": 25.74338,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτέζη_Αμοργού (S. Aegean)",
        "lat": 36.83604,
        "lng": 25.85338,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάτω_Ακρωτήρι_Αμοργού (S. Aegean)",
        "lat": 36.82658,
        "lng": 25.85745,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξυλοκερατιδίο_Αμοργού (S. Aegean)",
        "lat": 36.82948,
        "lng": 25.86592,
        "pollution": 0.28,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσαμπίκα_Ρόδου (S. Aegean)",
        "lat": 36.229,
        "lng": 28.1491,
        "pollution": 0.41,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Στεγνά_Ρόδου (S. Aegean)",
        "lat": 36.20531,
        "lng": 28.13992,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Αγάθη_Ρόδου (S. Aegean)",
        "lat": 36.1756,
        "lng": 28.0986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χαράκι_Ρόδου (S. Aegean)",
        "lat": 36.1664,
        "lng": 28.0944,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Καλάθου_–_Θολάρι_Ρόδου (S. Aegean)",
        "lat": 36.12678,
        "lng": 28.07079,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλήχα_Ρόδου (S. Aegean)",
        "lat": 36.1078,
        "lng": 28.06829,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλος_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.0956,
        "lng": 28.0858,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρός_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.08593,
        "lng": 28.0882,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πεύκοι_Ρόδου (S. Aegean)",
        "lat": 36.07064,
        "lng": 28.05183,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_Ρόδου (S. Aegean)",
        "lat": 36.07588,
        "lng": 28.01868,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γλύστρα_Ρόδου (S. Aegean)",
        "lat": 36.06581,
        "lng": 27.99549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_3_Ρόδου (S. Aegean)",
        "lat": 36.06274,
        "lng": 27.99257,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_2_Ρόδου (S. Aegean)",
        "lat": 36.053,
        "lng": 27.9745,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_1_Ρόδου (S. Aegean)",
        "lat": 36.0494,
        "lng": 27.9694,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κιοτάρι_Ρόδου (S. Aegean)",
        "lat": 36.0428,
        "lng": 27.9492,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γεννάδι_Ρόδου (S. Aegean)",
        "lat": 36.0194,
        "lng": 27.9294,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιά_Ρόδου (S. Aegean)",
        "lat": 35.9575,
        "lng": 27.8839,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλημμύρι_Ρόδου (S. Aegean)",
        "lat": 35.92136,
        "lng": 27.84504,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πρασονήσι_Ρόδου (S. Aegean)",
        "lat": 35.88875,
        "lng": 27.7762,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ"
    },
    {
        "name": "Ρένη_Ρόδου (S. Aegean)",
        "lat": 36.40443,
        "lng": 28.2284,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_–_Καβουράκια_Ρόδου (S. Aegean)",
        "lat": 36.39834,
        "lng": 28.23213,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αζόλιμνος_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4105,
        "lng": 24.96419,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ (22 ΒΑΘΜΟΙ ΚΕΛΣΙΟΥ),ΔΙΑΥΓΗ"
    },
    {
        "name": "Φάμπρικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39214,
        "lng": 24.95303,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ (26 ΒΑΘΜΟΙ ΚΕΛΣΙΟΥ),ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάρη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38977,
        "lng": 24.94531,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ (25 ΒΑΘΜΟΙ ΚΕΛΣΙΟΥ),ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάρη_–_Αχλάδι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38803,
        "lng": 24.94102,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ (25 ΒΑΘΜΟΙ ΚΕΛΣΙΟΥ),ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέγας_Γιαλός_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3787,
        "lng": 24.90943,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ (25 ΒΑΘΜΟΙ ΚΕΛΣΙΟΥ),ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγκαθωπές_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3852,
        "lng": 24.881,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ (23 ΒΑΘΜΟΙ ΚΕΛΣΙΟΥ),ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόμητο_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.37692,
        "lng": 24.88273,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ (26 ΒΑΘΜΟΙ ΚΕΛΣΙΟΥ),ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Μαράθι_Πάτμου (S. Aegean)",
        "lat": 37.36722,
        "lng": 26.72549,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάγια_Πάτμου (S. Aegean)",
        "lat": 37.34983,
        "lng": 26.57357,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάμπος_Πάτμου (S. Aegean)",
        "lat": 37.35069,
        "lng": 26.56664,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγριολίβαδο_Πάτμου (S. Aegean)",
        "lat": 37.3417,
        "lng": 26.55568,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σκάλα_Πάτμου (S. Aegean)",
        "lat": 37.3258,
        "lng": 26.5433,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μελόι_Πάτμου (S. Aegean)",
        "lat": 37.3306,
        "lng": 26.5547,
        "pollution": 0.57,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γροίκος_Πάτμου (S. Aegean)",
        "lat": 37.30267,
        "lng": 26.56095,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέτρα_Πάτμου (S. Aegean)",
        "lat": 37.2944,
        "lng": 26.5606,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Πάτμου (S. Aegean)",
        "lat": 37.27942,
        "lng": 26.54536,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παχιά_Άμμος_Νισύρου (S. Aegean)",
        "lat": 36.59035,
        "lng": 27.20795,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιές_Νισύρου (S. Aegean)",
        "lat": 36.6006,
        "lng": 27.2019,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πάλοι_Νισύρου (S. Aegean)",
        "lat": 36.61835,
        "lng": 27.17334,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Χοχλάκι_Νισύρου (S. Aegean)",
        "lat": 36.60921,
        "lng": 27.12986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγιάσσος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.96564,
        "lng": 25.42549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Λιόφαγος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02164,
        "lng": 25.3718,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02739,
        "lng": 25.37009,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.06829,
        "lng": 25.35549,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Προκόπιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07386,
        "lng": 25.35087,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0987,
        "lng": 25.375,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βίντζι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.10799,
        "lng": 25.37404,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόλλων_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.17986,
        "lng": 25.55234,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μουτσούνα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07792,
        "lng": 25.58692,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κέδρος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09767,
        "lng": 25.8035,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Σταυρός_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09988,
        "lng": 25.79601,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Άμμος_Μερσίνι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.8726,
        "lng": 25.51016,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσιγούρη_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86502,
        "lng": 25.51659,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Ηρακλειάς_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86214,
        "lng": 25.46931,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόρι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.945,
        "lng": 25.6207,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φανό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9359,
        "lng": 25.61615,
        "pollution": 0.34,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατιά_Πούντα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93634,
        "lng": 25.61986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λουτρό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9315,
        "lng": 25.5963,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93155,
        "lng": 25.60261,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σορώνη_Ρόδου (S. Aegean)",
        "lat": 36.37145,
        "lng": 27.99917,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Καλλιθέα_Ρόδου (S. Aegean)",
        "lat": 36.3785,
        "lng": 28.23811,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόκκινα_–_Γούρνες_Ρόδου (S. Aegean)",
        "lat": 36.37657,
        "lng": 28.23749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαύρος_Κάβος_–_Αγκάλι_Ρόδου (S. Aegean)",
        "lat": 36.37392,
        "lng": 28.23228,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμούδες_Ρόδου (S. Aegean)",
        "lat": 36.36851,
        "lng": 28.22299,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_3_Ρόδου (S. Aegean)",
        "lat": 36.35906,
        "lng": 28.21441,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_2_Ρόδου (S. Aegean)",
        "lat": 36.3639,
        "lng": 28.2192,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_1_Ρόδου (S. Aegean)",
        "lat": 36.34439,
        "lng": 28.20541,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καθαρά_Φαληρακίου_Ρόδου (S. Aegean)",
        "lat": 36.33361,
        "lng": 28.20818,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαντώματα_Ρόδου (S. Aegean)",
        "lat": 36.3297,
        "lng": 28.2114,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άντονι_Κουίν_Ρόδου (S. Aegean)",
        "lat": 36.3217,
        "lng": 28.2092,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαδικό_Ρόδου (S. Aegean)",
        "lat": 36.32024,
        "lng": 28.20553,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τραουνού_Ρόδου (S. Aegean)",
        "lat": 36.31,
        "lng": 28.1942,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βίγλα_Ρόδου (S. Aegean)",
        "lat": 36.3064,
        "lng": 28.1908,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαραθούντα_Σύμης (S. Aegean)",
        "lat": 36.56613,
        "lng": 27.86227,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νανού_Σύμης (S. Aegean)",
        "lat": 36.58244,
        "lng": 27.85952,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Σύμης (S. Aegean)",
        "lat": 36.59816,
        "lng": 27.87114,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νότια_Ακτή_Πέδι_Σύμης (S. Aegean)",
        "lat": 36.61322,
        "lng": 27.85668,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέδι_Άγιος_Νικόλαος_Σύμης (S. Aegean)",
        "lat": 36.61479,
        "lng": 27.86873,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Σύμης (S. Aegean)",
        "lat": 36.6235,
        "lng": 27.87029,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Ν.Ο.Σ._Σύμης (S. Aegean)",
        "lat": 36.61853,
        "lng": 27.83829,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Νημπορειού_Σύμης (S. Aegean)",
        "lat": 36.62147,
        "lng": 27.82086,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλεισίδι_Ανάφης (S. Aegean)",
        "lat": 36.34455,
        "lng": 25.77716,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρούκουνας_Ανάφης (S. Aegean)",
        "lat": 36.3472,
        "lng": 25.79607,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρίβα_Θηρασιάς_Θήρας (S. Aegean)",
        "lat": 36.4539,
        "lng": 25.3436,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Τέλενδος_Καλυμνίων (S. Aegean)",
        "lat": 36.9997,
        "lng": 26.92306,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Εμπορειός_Καλυμνίων (S. Aegean)",
        "lat": 37.04605,
        "lng": 26.92937,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Αργινώντα_Καλυμνίων (S. Aegean)",
        "lat": 37.0151,
        "lng": 26.9676,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ"
    },
    {
        "name": "Μασούρι_Μυρτιών_Καλυμνίων (S. Aegean)",
        "lat": 36.9975,
        "lng": 26.93518,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μυρτιές_Καλυμνίων (S. Aegean)",
        "lat": 36.98971,
        "lng": 26.93102,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Καντούνι_Καλυμνίων (S. Aegean)",
        "lat": 36.97013,
        "lng": 26.93423,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Θέρμα_Καλυμνίων (S. Aegean)",
        "lat": 36.93882,
        "lng": 26.98734,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Ψέριμος_Καλυμνίων (S. Aegean)",
        "lat": 36.93278,
        "lng": 27.13332,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ.ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΛΑΔΙΩΝ ΑΠΌ ΣΚΑΦΟΙ)"
    },
    {
        "name": "Λιεντού_Λειψών (S. Aegean)",
        "lat": 37.29757,
        "lng": 26.76388,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_2_Κω (S. Aegean)",
        "lat": 36.8903,
        "lng": 27.1831,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΑΡΚΕΤΑ ΦΥΚΙΑ ΜΕΧΡΙ 2 ΜΕΤΡΑ ΜΕΣΑ ΣΤΗ ΘΑΛΑΣΣΑ)"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_1_Κω (S. Aegean)",
        "lat": 36.8806,
        "lng": 27.1453,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Τρούλλος_Κω (S. Aegean)",
        "lat": 36.8606,
        "lng": 27.1114,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Μαστιχάρι_Κω (S. Aegean)",
        "lat": 36.8489,
        "lng": 27.07397,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ ΜΟΝΟ ΣΤΟ ΑΝΑΤΟΛΙΚΟ ΤΜΗΜΑ ΤΗΣ ΑΚΤΗΣ)"
    },
    {
        "name": "Παράδεισος_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.76083,
        "lng": 27.00829,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σκέθριο_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.73497,
        "lng": 26.97198,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άκρο_Χελώνας_Κω (S. Aegean)",
        "lat": 36.7567,
        "lng": 27.1008,
        "pollution": 0.26,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ (ΕΛΑΦΡΩΣ ΘΟΛΑ)"
    },
    {
        "name": "Γουρνιάτης_Κω (S. Aegean)",
        "lat": 36.75784,
        "lng": 27.11132,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Καρδάμαινα_Κω (S. Aegean)",
        "lat": 36.77991,
        "lng": 27.14237,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βουνό_Κω (S. Aegean)",
        "lat": 36.8114,
        "lng": 27.1806,
        "pollution": 0.68,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Φωκάς_Κω (S. Aegean)",
        "lat": 36.8589,
        "lng": 27.3542,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πευκοκεφαλή_1_Κω (S. Aegean)",
        "lat": 36.8742,
        "lng": 27.3517,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πευκοκεφαλή_2_Κω (S. Aegean)",
        "lat": 36.8772,
        "lng": 27.3494,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ (ΕΛΑΦΡΩΣ ΘΟΛΑ)"
    },
    {
        "name": "Ψαλίδι_Κω (S. Aegean)",
        "lat": 36.88622,
        "lng": 27.33062,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ (ΕΛΑΦΡΩΣ ΘΟΛΑ)"
    },
    {
        "name": "Αναβόλια_Κω (S. Aegean)",
        "lat": 36.8867,
        "lng": 27.3081,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ ΕΚΤΟΣ ΝΕΡΟΥ ΣΥΣΣΩΡΕΥΜΕΝΑ ΣΤΗ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Ακταίον_Κω (S. Aegean)",
        "lat": 36.88789,
        "lng": 27.30578,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κρητικά_2_Κω (S. Aegean)",
        "lat": 36.9019,
        "lng": 27.2856,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρητικά_1_Κω (S. Aegean)",
        "lat": 36.9108,
        "lng": 27.2828,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Ρω_Μεγίστης (S. Aegean)",
        "lat": 36.1531,
        "lng": 29.5053,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μεγίστης (S. Aegean)",
        "lat": 36.165,
        "lng": 29.5983,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Μεγίστης (S. Aegean)",
        "lat": 36.15888,
        "lng": 29.59582,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μανδράκι_Μεγίστης (S. Aegean)",
        "lat": 36.14752,
        "lng": 29.59891,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Θεολόγος_Ρόδου (S. Aegean)",
        "lat": 36.38741,
        "lng": 28.03425,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ)"
    },
    {
        "name": "Βάγιες_Ρόδου (S. Aegean)",
        "lat": 36.4092,
        "lng": 28.0886,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρεμαστή_Ρόδου (S. Aegean)",
        "lat": 36.4186,
        "lng": 28.1167,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ)"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_1_Ρόδου (S. Aegean)",
        "lat": 36.4225,
        "lng": 28.1461,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ)"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_2_Ρόδου (S. Aegean)",
        "lat": 36.4194,
        "lng": 28.1767,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ιξιά_1_Ρόδου (S. Aegean)",
        "lat": 36.42269,
        "lng": 28.19053,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ιξιά_2_Ρόδου (S. Aegean)",
        "lat": 36.425,
        "lng": 28.1944,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρητικά_Ρόδου (S. Aegean)",
        "lat": 36.4317,
        "lng": 28.2008,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ)"
    },
    {
        "name": "Ενυδρείου_1_Ρόδου (S. Aegean)",
        "lat": 36.44989,
        "lng": 28.21474,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ενυδρείου_2_Ρόδου (S. Aegean)",
        "lat": 36.456,
        "lng": 28.21906,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ενυδρείου_3_Ρόδου (S. Aegean)",
        "lat": 36.45342,
        "lng": 28.2248,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ζέφυρος_Ρόδου (S. Aegean)",
        "lat": 36.42885,
        "lng": 28.23475,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_Ρόδου (S. Aegean)",
        "lat": 36.29156,
        "lng": 28.18095,
        "pollution": 0.15,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_–_Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.25659,
        "lng": 28.16776,
        "pollution": 0.36,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.2489,
        "lng": 28.1669,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Έριστος_Τήλου (S. Aegean)",
        "lat": 36.43273,
        "lng": 27.3501,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Τήλου (S. Aegean)",
        "lat": 36.4122,
        "lng": 27.3897,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόνταμος_Χάλκης (S. Aegean)",
        "lat": 36.22225,
        "lng": 27.60498,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ)"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3-4BF),ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φελλός_Άνδρου (S. Aegean)",
        "lat": 37.89603,
        "lng": 24.71101,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Πέτρος_Άνδρου (S. Aegean)",
        "lat": 37.8782,
        "lng": 24.7536,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χρυσή_Άμμος_Άνδρου (S. Aegean)",
        "lat": 37.8755,
        "lng": 24.7584,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπατσί_Άνδρου (S. Aegean)",
        "lat": 37.8584,
        "lng": 24.785,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δελαβόγια_Άνδρου (S. Aegean)",
        "lat": 37.848,
        "lng": 24.7905,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόρθι_Άνδρου (S. Aegean)",
        "lat": 37.7692,
        "lng": 24.9537,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Παραπόρτι_Άνδρου (S. Aegean)",
        "lat": 37.83637,
        "lng": 24.94176,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νειμπορειό_Άνδρου (S. Aegean)",
        "lat": 37.8422,
        "lng": 24.935,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ποίσσες_Κέας (S. Aegean)",
        "lat": 37.59981,
        "lng": 24.2766,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδι_Κέας (S. Aegean)",
        "lat": 37.65815,
        "lng": 24.31457,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γιαλισκάρι_Κέας (S. Aegean)",
        "lat": 37.66249,
        "lng": 24.32136,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Οτζιάς_Κέας (S. Aegean)",
        "lat": 37.67483,
        "lng": 24.35047,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σπαθί_Κέας (S. Aegean)",
        "lat": 37.6466,
        "lng": 24.4017,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Κούνδουρου_Κέας (S. Aegean)",
        "lat": 37.5807,
        "lng": 24.2787,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χιβαδολίμνη_Μήλου (S. Aegean)",
        "lat": 36.6892,
        "lng": 24.4456,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Προβατάς_Μήλου (S. Aegean)",
        "lat": 36.66954,
        "lng": 24.44759,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Αγία_Κυριακή_Μήλου (S. Aegean)",
        "lat": 36.66992,
        "lng": 24.49687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλαθένια_Μήλου (S. Aegean)",
        "lat": 36.7543,
        "lng": 24.4127,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΓΑΛΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Πολλώνια_Μήλου (S. Aegean)",
        "lat": 36.7672,
        "lng": 24.5266,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Παλαιοχώρι_Μήλου (S. Aegean)",
        "lat": 36.67479,
        "lng": 24.51858,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Λαγκάδα_Μήλου (S. Aegean)",
        "lat": 36.72481,
        "lng": 24.44164,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παπικίνου_Μήλου (S. Aegean)",
        "lat": 36.72133,
        "lng": 24.45856,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Σερίφου (S. Aegean)",
        "lat": 37.16115,
        "lng": 24.52299,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14655,
        "lng": 24.51806,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβαδάκια_Σερίφου (S. Aegean)",
        "lat": 37.13938,
        "lng": 24.51525,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Σερίφου (S. Aegean)",
        "lat": 37.15566,
        "lng": 24.53234,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Γάνεμα_Σερίφου (S. Aegean)",
        "lat": 37.13712,
        "lng": 24.46259,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουταλάς_Σερίφου (S. Aegean)",
        "lat": 37.1377,
        "lng": 24.4559,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέγα_Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14063,
        "lng": 24.43133,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ (ΛΟΓΩ ΚΑΙΡΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Αβέσαλος_Σερίφου (S. Aegean)",
        "lat": 37.16192,
        "lng": 24.43633,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ (ΛΟΓΩ ΚΑΙΡΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Συκαμιά_Σερίφου (S. Aegean)",
        "lat": 37.19652,
        "lng": 24.47432,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ (ΛΟΓΩ ΚΑΙΡΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σερίφου (S. Aegean)",
        "lat": 37.20371,
        "lng": 24.51253,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ (ΛΟΓΩ ΚΑΙΡΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Βαθύ_Σίφνου (S. Aegean)",
        "lat": 36.93286,
        "lng": 24.68796,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χρυσοπηγή_Σίφνου (S. Aegean)",
        "lat": 36.9392,
        "lng": 24.7451,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σίφνου (S. Aegean)",
        "lat": 36.93099,
        "lng": 24.72862,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρες_Σίφνου (S. Aegean)",
        "lat": 36.9899,
        "lng": 24.67757,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χερσόνησος_Σίφνου (S. Aegean)",
        "lat": 37.0341,
        "lng": 24.65101,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριός_Πάρου (S. Aegean)",
        "lat": 37.09671,
        "lng": 25.14178,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Πάρου (S. Aegean)",
        "lat": 37.09393,
        "lng": 25.15473,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παροικιά_Πάρου (S. Aegean)",
        "lat": 37.08214,
        "lng": 25.14548,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράσπορος_Πάρου (S. Aegean)",
        "lat": 37.0756,
        "lng": 25.1342,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαραλυκή_Αντιπάρου (S. Aegean)",
        "lat": 37.03611,
        "lng": 25.0829,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Πάρου (S. Aegean)",
        "lat": 37.03177,
        "lng": 25.09769,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Πάρου (S. Aegean)",
        "lat": 36.99653,
        "lng": 25.13634,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φάραγγας_Πάρου (S. Aegean)",
        "lat": 36.98623,
        "lng": 25.15578,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δρυός_Πάρου (S. Aegean)",
        "lat": 37.00226,
        "lng": 25.22749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μάρπησσα_Πάρου (S. Aegean)",
        "lat": 37.01039,
        "lng": 25.24173,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσερδάκια_Πάρου (S. Aegean)",
        "lat": 37.015,
        "lng": 25.2502,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Μάρπησσας_Πάρου (S. Aegean)",
        "lat": 37.02771,
        "lng": 25.25187,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λογαράς_Πάρου (S. Aegean)",
        "lat": 37.0332,
        "lng": 25.2556,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Λιβάδι_Πάρου (S. Aegean)",
        "lat": 37.03566,
        "lng": 25.2589,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σάντα_Μαρία_Πάρου (S. Aegean)",
        "lat": 37.13115,
        "lng": 25.27723,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολυμπήθρες_Πάρου (S. Aegean)",
        "lat": 37.1291,
        "lng": 25.2153,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μοναστήρι__(Αη_Γιάννης_Δέτης)_Πάρου (S. Aegean)",
        "lat": 37.14634,
        "lng": 25.22474,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρι_Θήρας (S. Aegean)",
        "lat": 36.3765,
        "lng": 25.4863,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μονόλιθος_Θήρας (S. Aegean)",
        "lat": 36.4123,
        "lng": 25.48341,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμούδι_Θήρας (S. Aegean)",
        "lat": 36.4606,
        "lng": 25.37053,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλυχάδα_Θήρας (S. Aegean)",
        "lat": 36.33862,
        "lng": 25.432,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Περίσσα_1_Θήρας (S. Aegean)",
        "lat": 36.3391,
        "lng": 25.4538,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Περίσσα_2_Θήρας (S. Aegean)",
        "lat": 36.34974,
        "lng": 25.47004,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Ίου_Ιητών (S. Aegean)",
        "lat": 36.72539,
        "lng": 25.27292,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ"
    },
    {
        "name": "Τζαμαρία_Ιητών (S. Aegean)",
        "lat": 36.72437,
        "lng": 25.26453,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Κουμπάρα_Ιητών (S. Aegean)",
        "lat": 36.72518,
        "lng": 25.25589,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Αγία_Θεοδότη_Ιητών (S. Aegean)",
        "lat": 36.75388,
        "lng": 25.32804,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Ιητών (S. Aegean)",
        "lat": 36.73678,
        "lng": 25.365,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Φανάρι_Ιητών (S. Aegean)",
        "lat": 36.70389,
        "lng": 25.386,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάλαμος_Ιητών (S. Aegean)",
        "lat": 36.6937,
        "lng": 25.3805,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_Ανατολικά_Ιητών (S. Aegean)",
        "lat": 36.65768,
        "lng": 25.37262,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Μαγγανάρι_2_Ιητών (S. Aegean)",
        "lat": 36.65912,
        "lng": 25.36922,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Μαγγανάρι_1_Ιητών (S. Aegean)",
        "lat": 36.65774,
        "lng": 25.36511,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Μυλοπότας_Ιητών (S. Aegean)",
        "lat": 36.71151,
        "lng": 25.29546,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ"
    },
    {
        "name": "Αλοπρόνοια_Σικίνου (S. Aegean)",
        "lat": 36.6762,
        "lng": 25.1436,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τζανάκι_–_Στεφανίδα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.53997,
        "lng": 26.34035,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Κωνσταντίνος_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5281,
        "lng": 26.3533,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λειβάδι_–_Πλύστρες_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5425,
        "lng": 26.3431,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέρα_Γιαλός_Αστυπαλαίας (S. Aegean)",
        "lat": 36.54881,
        "lng": 26.35312,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_2_Αστυπαλαίας (S. Aegean)",
        "lat": 36.56079,
        "lng": 26.35451,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτεζάνα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5758,
        "lng": 26.3844,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοίνωντας_Αστυπαλαίας (S. Aegean)",
        "lat": 36.57651,
        "lng": 26.39142,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλεφούτι_Λέρου (S. Aegean)",
        "lat": 37.18853,
        "lng": 26.81606,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γούρνα_–_Δρυμώνας_Λέρου (S. Aegean)",
        "lat": 37.14715,
        "lng": 26.831,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουλούκι_Λέρου (S. Aegean)",
        "lat": 37.12657,
        "lng": 26.84475,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξηρόκαμπος_Λέρου (S. Aegean)",
        "lat": 37.1086,
        "lng": 26.8694,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βρωμόλιθος_Λέρου (S. Aegean)",
        "lat": 37.14571,
        "lng": 26.85997,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παντέλι_Λέρου (S. Aegean)",
        "lat": 37.1497,
        "lng": 26.8619,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Λέρου (S. Aegean)",
        "lat": 37.15705,
        "lng": 26.84933,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριθώνιο_Λέρου (S. Aegean)",
        "lat": 37.15674,
        "lng": 26.84251,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλίντα_Λέρου (S. Aegean)",
        "lat": 37.16249,
        "lng": 26.83595,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Διαφάνι_Καρπάθου (S. Aegean)",
        "lat": 35.75662,
        "lng": 27.21003,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απέλλα_Καρπάθου (S. Aegean)",
        "lat": 35.6025,
        "lng": 27.1594,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πηγάδια_Καρπάθου (S. Aegean)",
        "lat": 35.50978,
        "lng": 27.20644,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμωπή_Καρπάθου (S. Aegean)",
        "lat": 35.47262,
        "lng": 27.19413,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Καρπάθου (S. Aegean)",
        "lat": 35.45388,
        "lng": 27.16655,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Νικόλαος_Φοινίκι_Καρπάθου (S. Aegean)",
        "lat": 35.4918,
        "lng": 27.11712,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Εμπορειός_Κάσου (S. Aegean)",
        "lat": 35.41673,
        "lng": 26.93113,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαφάτη_Μυκόνου (S. Aegean)",
        "lat": 37.4418,
        "lng": 25.4223,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλό_Λιβάδι_Μυκόνου (S. Aegean)",
        "lat": 37.4339,
        "lng": 25.40708,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ελιά_Μυκόνου (S. Aegean)",
        "lat": 37.4223,
        "lng": 25.3902,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγράρι_Μυκόνου (S. Aegean)",
        "lat": 37.42074,
        "lng": 25.38326,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλιντρί_Μυκόνου (S. Aegean)",
        "lat": 37.41466,
        "lng": 25.36904,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαμοπόδι_Μυκόνου (S. Aegean)",
        "lat": 37.41,
        "lng": 25.35679,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράγκα_Μυκόνου (S. Aegean)",
        "lat": 37.40768,
        "lng": 25.34937,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_2_Μυκόνου (S. Aegean)",
        "lat": 37.4091,
        "lng": 25.3481,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_1_Μυκόνου (S. Aegean)",
        "lat": 37.41394,
        "lng": 25.34419,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαρού_Μυκόνου (S. Aegean)",
        "lat": 37.4154,
        "lng": 25.3376,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ορνός_Μυκόνου (S. Aegean)",
        "lat": 37.42248,
        "lng": 25.32337,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μυκόνου (S. Aegean)",
        "lat": 37.4691,
        "lng": 25.3182,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ερμούπολη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4424,
        "lng": 24.9461,
        "pollution": 0.15,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-8 BF),ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Αστέρια_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4466,
        "lng": 24.9474,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-8 BF),ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ),ΤΗΝ ΗΜΕΡΑ ΤΗΣ ΔΕΙΓΜΑΤΟΛΗΨΙΑΣ ΕΜΦΑΝΊΣΤΗΚΑΝ ΜΕΡΙΚΆ ΕΠΙΠΛΕΌΝΤΑ ΣΚΟΥΠΙΔΙΑ ΌΠΩΣ ΜΙΑ ΠΛΑΣΤΙΚΗ ΣΑΚΟΥΛΑ ΚΑΙ ΚΑΤΙ ΞΥΛΑ"
    },
    {
        "name": "Δελφίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.45846,
        "lng": 24.89792,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-8 BF),ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Κίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.44623,
        "lng": 24.90012,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-8 BF),ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Γαλισσάς_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.42169,
        "lng": 24.8776,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΘΟΛΑ (ΛΟΓΩ ΚΥΜΑΤΙΣΜΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.24,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3-4 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαχνό_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.393,
        "lng": 24.8842,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3-4 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Κολυμπήθρα_Τήνου (S. Aegean)",
        "lat": 37.6309,
        "lng": 25.1452,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΑ)"
    },
    {
        "name": "Καβαλουρκό_Τήνου (S. Aegean)",
        "lat": 37.65948,
        "lng": 25.06085,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ)"
    },
    {
        "name": "Όρμος_Ιστερνιών_Τήνου (S. Aegean)",
        "lat": 37.61451,
        "lng": 25.0434,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΑ)"
    },
    {
        "name": "Όρμος_Γιαννάκη_Τήνου (S. Aegean)",
        "lat": 37.59538,
        "lng": 25.06749,
        "pollution": 0.21,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Καλύβια_Τήνου (S. Aegean)",
        "lat": 37.5915,
        "lng": 25.0734,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Άγιος_Πέτρος_Τήνου (S. Aegean)",
        "lat": 37.5877,
        "lng": 25.0841,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Ρωμανός_Τήνου (S. Aegean)",
        "lat": 37.57195,
        "lng": 25.1101,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κιόνια_Τήνου (S. Aegean)",
        "lat": 37.5519,
        "lng": 25.14,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΑ)"
    },
    {
        "name": "Σταυρός_Τήνου (S. Aegean)",
        "lat": 37.54512,
        "lng": 25.14902,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΑ)"
    },
    {
        "name": "Καλάμια_Τήνου (S. Aegean)",
        "lat": 37.54058,
        "lng": 25.15439,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Άγιος_Φωκάς_Τήνου (S. Aegean)",
        "lat": 37.5307,
        "lng": 25.1791,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Τήνου (S. Aegean)",
        "lat": 37.53147,
        "lng": 25.21032,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Άγιος_Γιάννης_Τήνου (S. Aegean)",
        "lat": 37.53382,
        "lng": 25.21932,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ)"
    },
    {
        "name": "Αγκάλη_Φολεγάνδρου (S. Aegean)",
        "lat": 36.63085,
        "lng": 24.89396,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ, ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ "
    },
    {
        "name": "Καραβοστάσι_Φολεγάνδρου (S. Aegean)",
        "lat": 36.6154,
        "lng": 24.9482,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΡΥΠΑΝΣΗ ΑΠΟ ΦΕΡΤΕΣ ΥΛΕΣ ΛΟΓΩ ΕΝΤΟΝΗΣ ΒΡΟΧΟΠΤΩΣΗΣ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ, ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ "
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Κύθνου (S. Aegean)",
        "lat": 37.46162,
        "lng": 24.43371,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλη_Ποτάμια_Κύθνου (S. Aegean)",
        "lat": 37.4597,
        "lng": 24.42909,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοινάρι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44502,
        "lng": 24.4267,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44159,
        "lng": 24.4258,
        "pollution": 0.52,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόκριση_Κύθνου (S. Aegean)",
        "lat": 37.4141,
        "lng": 24.37898,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κανάλα_Κύθνου (S. Aegean)",
        "lat": 37.34634,
        "lng": 24.43193,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέριχας_Κύθνου (S. Aegean)",
        "lat": 37.38857,
        "lng": 24.39688,
        "pollution": 0.24,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εννιάς_Κιμώλου (S. Aegean)",
        "lat": 36.77711,
        "lng": 24.56718,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δέκας_Κιμώλου (S. Aegean)",
        "lat": 36.7851,
        "lng": 24.5312,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ)"
    },
    {
        "name": "Καλαμίτσι_Κιμώλου (S. Aegean)",
        "lat": 36.77429,
        "lng": 24.54621,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπονάτσα_Κιμώλου (S. Aegean)",
        "lat": 36.77588,
        "lng": 24.55013,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Κιμώλου (S. Aegean)",
        "lat": 36.77735,
        "lng": 24.55759,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Κιμώλου (S. Aegean)",
        "lat": 36.78584,
        "lng": 24.57815,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΑΠΌ ΣΚΑΦΗ)"
    },
    {
        "name": "Γούπα_Κιμώλου (S. Aegean)",
        "lat": 36.79008,
        "lng": 24.58181,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλήμα_Κιμώλου (S. Aegean)",
        "lat": 36.79943,
        "lng": 24.5899,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Πράσσα_Κιμώλου (S. Aegean)",
        "lat": 36.8245,
        "lng": 24.6003,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξυλοκερατιδίο_Αμοργού (S. Aegean)",
        "lat": 36.82948,
        "lng": 25.86592,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάτω_Ακρωτήρι_Αμοργού (S. Aegean)",
        "lat": 36.82658,
        "lng": 25.85745,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτέζη_Αμοργού (S. Aegean)",
        "lat": 36.83604,
        "lng": 25.85338,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλοταρίτισσα_Αμοργού (S. Aegean)",
        "lat": 36.79318,
        "lng": 25.74338,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Παύλος_Αμοργού (S. Aegean)",
        "lat": 36.87892,
        "lng": 25.93107,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Αιγιάλης_Αμοργού (S. Aegean)",
        "lat": 36.90456,
        "lng": 25.97747,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πρασονήσι_Ρόδου (S. Aegean)",
        "lat": 35.88875,
        "lng": 27.7762,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλημμύρι_Ρόδου (S. Aegean)",
        "lat": 35.92136,
        "lng": 27.84504,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιά_Ρόδου (S. Aegean)",
        "lat": 35.9575,
        "lng": 27.8839,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γεννάδι_Ρόδου (S. Aegean)",
        "lat": 36.0194,
        "lng": 27.9294,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κιοτάρι_Ρόδου (S. Aegean)",
        "lat": 36.0428,
        "lng": 27.9492,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_1_Ρόδου (S. Aegean)",
        "lat": 36.0494,
        "lng": 27.9694,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_2_Ρόδου (S. Aegean)",
        "lat": 36.053,
        "lng": 27.9745,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_3_Ρόδου (S. Aegean)",
        "lat": 36.06274,
        "lng": 27.99257,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γλύστρα_Ρόδου (S. Aegean)",
        "lat": 36.06581,
        "lng": 27.99549,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_Ρόδου (S. Aegean)",
        "lat": 36.07588,
        "lng": 28.01868,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πεύκοι_Ρόδου (S. Aegean)",
        "lat": 36.07064,
        "lng": 28.05183,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρός_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.08593,
        "lng": 28.0882,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλος_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.0956,
        "lng": 28.0858,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλήχα_Ρόδου (S. Aegean)",
        "lat": 36.1078,
        "lng": 28.06829,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Καλάθου_–_Θολάρι_Ρόδου (S. Aegean)",
        "lat": 36.12678,
        "lng": 28.07079,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χαράκι_Ρόδου (S. Aegean)",
        "lat": 36.1664,
        "lng": 28.0944,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Αγάθη_Ρόδου (S. Aegean)",
        "lat": 36.1756,
        "lng": 28.0986,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ)"
    },
    {
        "name": "Στεγνά_Ρόδου (S. Aegean)",
        "lat": 36.20531,
        "lng": 28.13992,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσαμπίκα_Ρόδου (S. Aegean)",
        "lat": 36.229,
        "lng": 28.1491,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_–_Καβουράκια_Ρόδου (S. Aegean)",
        "lat": 36.39834,
        "lng": 28.23213,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Ρόδου (S. Aegean)",
        "lat": 36.40443,
        "lng": 28.2284,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αζόλιμνος_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4105,
        "lng": 24.96419,
        "pollution": 0.36,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ (6-7BF),ΘΟΛΑ (ΛΟΓΩ ΚΥΜΑΤΙΣΜΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Φάμπρικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39214,
        "lng": 24.95303,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ (7-8BF),ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Βάρη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38977,
        "lng": 24.94531,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ (7-8BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάρη_–_Αχλάδι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38803,
        "lng": 24.94102,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ (6-7BF),ΔΙΑΥΓΗ,ΠΑΡΑ ΤΟ ΓΕΓΟΝΟΣ ΌΤΙ ΥΠΑΡΧΕΙ ΑΝΕΜΟΣ Η ΘΑΛΑΣΣΑ ΗΤΑΝ ΗΡΕΜΗ"
    },
    {
        "name": "Μέγας_Γιαλός_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3787,
        "lng": 24.90943,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ (6-7BF),ΔΙΑΥΓΗ,ΠΑΡΑ ΤΟ ΓΕΓΟΝΟΣ ΌΤΙ ΥΠΑΡΧΕΙ ΑΝΕΜΟΣ Η ΘΑΛΑΣΣΑ ΗΤΑΝ ΗΡΕΜΗ"
    },
    {
        "name": "Αγκαθωπές_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3852,
        "lng": 24.881,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ (8 BF),ΘΟΛΑ (ΛΟΓΩ ΚΥΜΑΤΙΣΜΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Κόμητο_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.37692,
        "lng": 24.88273,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Ψιλή_Άμμος_Πάτμου (S. Aegean)",
        "lat": 37.27942,
        "lng": 26.54536,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Μαράθι_Πάτμου (S. Aegean)",
        "lat": 37.36722,
        "lng": 26.72549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σκάλα_Πάτμου (S. Aegean)",
        "lat": 37.3258,
        "lng": 26.5433,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γροίκος_Πάτμου (S. Aegean)",
        "lat": 37.30267,
        "lng": 26.56095,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέτρα_Πάτμου (S. Aegean)",
        "lat": 37.2944,
        "lng": 26.5606,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μελόι_Πάτμου (S. Aegean)",
        "lat": 37.3306,
        "lng": 26.5547,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγριολίβαδο_Πάτμου (S. Aegean)",
        "lat": 37.3417,
        "lng": 26.55568,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάμπος_Πάτμου (S. Aegean)",
        "lat": 37.35069,
        "lng": 26.56664,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάγια_Πάτμου (S. Aegean)",
        "lat": 37.34983,
        "lng": 26.57357,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παχιά_Άμμος_Νισύρου (S. Aegean)",
        "lat": 36.59035,
        "lng": 27.20795,
        "pollution": 0.44,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιές_Νισύρου (S. Aegean)",
        "lat": 36.6006,
        "lng": 27.2019,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πάλοι_Νισύρου (S. Aegean)",
        "lat": 36.61835,
        "lng": 27.17334,
        "pollution": 0.22,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χοχλάκι_Νισύρου (S. Aegean)",
        "lat": 36.60921,
        "lng": 27.12986,
        "pollution": 0.43,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μουτσούνα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07792,
        "lng": 25.58692,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγιάσσος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.96564,
        "lng": 25.42549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02739,
        "lng": 25.37009,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Λιόφαγος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02164,
        "lng": 25.3718,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.06829,
        "lng": 25.35549,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Προκόπιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07386,
        "lng": 25.35087,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0987,
        "lng": 25.375,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Βίντζι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.10799,
        "lng": 25.37404,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόλλων_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.17986,
        "lng": 25.55234,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κέδρος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09767,
        "lng": 25.8035,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σταυρός_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09988,
        "lng": 25.79601,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Άμμος_Μερσίνι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.8726,
        "lng": 25.51016,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσιγούρη_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86502,
        "lng": 25.51659,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Ηρακλειάς_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86214,
        "lng": 25.46931,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόρι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.945,
        "lng": 25.6207,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φανό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9359,
        "lng": 25.61615,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατιά_Πούντα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93634,
        "lng": 25.61986,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93155,
        "lng": 25.60261,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λουτρό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9315,
        "lng": 25.5963,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ)"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σορώνη_Ρόδου (S. Aegean)",
        "lat": 36.37145,
        "lng": 27.99917,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Βίγλα_Ρόδου (S. Aegean)",
        "lat": 36.3064,
        "lng": 28.1908,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τραουνού_Ρόδου (S. Aegean)",
        "lat": 36.31,
        "lng": 28.1942,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαδικό_Ρόδου (S. Aegean)",
        "lat": 36.32024,
        "lng": 28.20553,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άντονι_Κουίν_Ρόδου (S. Aegean)",
        "lat": 36.3217,
        "lng": 28.2092,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαντώματα_Ρόδου (S. Aegean)",
        "lat": 36.3297,
        "lng": 28.2114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καθαρά_Φαληρακίου_Ρόδου (S. Aegean)",
        "lat": 36.33361,
        "lng": 28.20818,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_1_Ρόδου (S. Aegean)",
        "lat": 36.34439,
        "lng": 28.20541,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_3_Ρόδου (S. Aegean)",
        "lat": 36.35906,
        "lng": 28.21441,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_2_Ρόδου (S. Aegean)",
        "lat": 36.3639,
        "lng": 28.2192,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμούδες_Ρόδου (S. Aegean)",
        "lat": 36.36851,
        "lng": 28.22299,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαύρος_Κάβος_–_Αγκάλι_Ρόδου (S. Aegean)",
        "lat": 36.37392,
        "lng": 28.23228,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόκκινα_–_Γούρνες_Ρόδου (S. Aegean)",
        "lat": 36.37657,
        "lng": 28.23749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλλιθέα_Ρόδου (S. Aegean)",
        "lat": 36.3785,
        "lng": 28.23811,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Νημπορειού_Σύμης (S. Aegean)",
        "lat": 36.62147,
        "lng": 27.82086,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Ν.Ο.Σ._Σύμης (S. Aegean)",
        "lat": 36.61853,
        "lng": 27.83829,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νότια_Ακτή_Πέδι_Σύμης (S. Aegean)",
        "lat": 36.61322,
        "lng": 27.85668,
        "pollution": 0.46,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέδι_Άγιος_Νικόλαος_Σύμης (S. Aegean)",
        "lat": 36.61479,
        "lng": 27.86873,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Σύμης (S. Aegean)",
        "lat": 36.59816,
        "lng": 27.87114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νανού_Σύμης (S. Aegean)",
        "lat": 36.58244,
        "lng": 27.85952,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Σύμης (S. Aegean)",
        "lat": 36.6235,
        "lng": 27.87029,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαραθούντα_Σύμης (S. Aegean)",
        "lat": 36.56613,
        "lng": 27.86227,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλεισίδι_Ανάφης (S. Aegean)",
        "lat": 36.34455,
        "lng": 25.77716,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρούκουνας_Ανάφης (S. Aegean)",
        "lat": 36.3472,
        "lng": 25.79607,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Ρίβα_Θηρασιάς_Θήρας (S. Aegean)",
        "lat": 36.4539,
        "lng": 25.3436,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αργινώντα_Καλυμνίων (S. Aegean)",
        "lat": 37.0151,
        "lng": 26.9676,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εμπορειός_Καλυμνίων (S. Aegean)",
        "lat": 37.04605,
        "lng": 26.92937,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Θέρμα_Καλυμνίων (S. Aegean)",
        "lat": 36.93882,
        "lng": 26.98734,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καντούνι_Καλυμνίων (S. Aegean)",
        "lat": 36.97013,
        "lng": 26.93423,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μασούρι_Μυρτιών_Καλυμνίων (S. Aegean)",
        "lat": 36.9975,
        "lng": 26.93518,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μυρτιές_Καλυμνίων (S. Aegean)",
        "lat": 36.98971,
        "lng": 26.93102,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Τέλενδος_Καλυμνίων (S. Aegean)",
        "lat": 36.9997,
        "lng": 26.92306,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Ψέριμος_Καλυμνίων (S. Aegean)",
        "lat": 36.93278,
        "lng": 27.13332,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιεντού_Λειψών (S. Aegean)",
        "lat": 37.29757,
        "lng": 26.76388,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακταίον_Κω (S. Aegean)",
        "lat": 36.88789,
        "lng": 27.30578,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αναβόλια_Κω (S. Aegean)",
        "lat": 36.8867,
        "lng": 27.3081,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Φωκάς_Κω (S. Aegean)",
        "lat": 36.8589,
        "lng": 27.3542,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πευκοκεφαλή_1_Κω (S. Aegean)",
        "lat": 36.8742,
        "lng": 27.3517,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πευκοκεφαλή_2_Κω (S. Aegean)",
        "lat": 36.8772,
        "lng": 27.3494,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαλίδι_Κω (S. Aegean)",
        "lat": 36.88622,
        "lng": 27.33062,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΕΚΤΟΣ ΘΑΛΑΣΣΑΣ)"
    },
    {
        "name": "Κρητικά_2_Κω (S. Aegean)",
        "lat": 36.9019,
        "lng": 27.2856,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κρητικά_1_Κω (S. Aegean)",
        "lat": 36.9108,
        "lng": 27.2828,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_2_Κω (S. Aegean)",
        "lat": 36.8903,
        "lng": 27.1831,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_1_Κω (S. Aegean)",
        "lat": 36.8806,
        "lng": 27.1453,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ ΕΚΤΟΣ ΘΑΛΑΣΣΑΣ)"
    },
    {
        "name": "Τρούλλος_Κω (S. Aegean)",
        "lat": 36.8606,
        "lng": 27.1114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Μαστιχάρι_Κω (S. Aegean)",
        "lat": 36.8489,
        "lng": 27.07397,
        "pollution": 0.4,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ ΕΚΤΟΣ ΘΑΛΑΣΣΑΣ)"
    },
    {
        "name": "Σκέθριο_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.73497,
        "lng": 26.97198,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράδεισος_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.76083,
        "lng": 27.00829,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άκρο_Χελώνας_Κω (S. Aegean)",
        "lat": 36.7567,
        "lng": 27.1008,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γουρνιάτης_Κω (S. Aegean)",
        "lat": 36.75784,
        "lng": 27.11132,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καρδάμαινα_Κω (S. Aegean)",
        "lat": 36.77991,
        "lng": 27.14237,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βουνό_Κω (S. Aegean)",
        "lat": 36.8114,
        "lng": 27.1806,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μεγίστης (S. Aegean)",
        "lat": 36.165,
        "lng": 29.5983,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μανδράκι_Μεγίστης (S. Aegean)",
        "lat": 36.14752,
        "lng": 29.59891,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Ρω_Μεγίστης (S. Aegean)",
        "lat": 36.1531,
        "lng": 29.5053,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Μεγίστης (S. Aegean)",
        "lat": 36.15888,
        "lng": 29.59582,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Θεολόγος_Ρόδου (S. Aegean)",
        "lat": 36.38741,
        "lng": 28.03425,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Βάγιες_Ρόδου (S. Aegean)",
        "lat": 36.4092,
        "lng": 28.0886,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Κρεμαστή_Ρόδου (S. Aegean)",
        "lat": 36.4186,
        "lng": 28.1167,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_1_Ρόδου (S. Aegean)",
        "lat": 36.4225,
        "lng": 28.1461,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_2_Ρόδου (S. Aegean)",
        "lat": 36.4194,
        "lng": 28.1767,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ιξιά_1_Ρόδου (S. Aegean)",
        "lat": 36.42269,
        "lng": 28.19053,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ιξιά_2_Ρόδου (S. Aegean)",
        "lat": 36.425,
        "lng": 28.1944,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρητικά_Ρόδου (S. Aegean)",
        "lat": 36.4317,
        "lng": 28.2008,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Ενυδρείου_1_Ρόδου (S. Aegean)",
        "lat": 36.44989,
        "lng": 28.21474,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ενυδρείου_2_Ρόδου (S. Aegean)",
        "lat": 36.456,
        "lng": 28.21906,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ενυδρείου_3_Ρόδου (S. Aegean)",
        "lat": 36.45342,
        "lng": 28.2248,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ζέφυρος_Ρόδου (S. Aegean)",
        "lat": 36.42885,
        "lng": 28.23475,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_Ρόδου (S. Aegean)",
        "lat": 36.29156,
        "lng": 28.18095,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_–_Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.25659,
        "lng": 28.16776,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.2489,
        "lng": 28.1669,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Έριστος_Τήλου (S. Aegean)",
        "lat": 36.43273,
        "lng": 27.3501,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ ΛΟΓΩ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Λιβάδια_Τήλου (S. Aegean)",
        "lat": 36.4122,
        "lng": 27.3897,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόνταμος_Χάλκης (S. Aegean)",
        "lat": 36.22225,
        "lng": 27.60498,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σπαθί_Κέας (S. Aegean)",
        "lat": 37.6466,
        "lng": 24.4017,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εννιάς_Κιμώλου (S. Aegean)",
        "lat": 36.77711,
        "lng": 24.56718,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.53,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ(28 ΒΑΘΜΟΙ ΚΕΛΣΙΟΥ),ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φελλός_Άνδρου (S. Aegean)",
        "lat": 37.89603,
        "lng": 24.71101,
        "pollution": 0.24,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Πέτρος_Άνδρου (S. Aegean)",
        "lat": 37.8782,
        "lng": 24.7536,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χρυσή_Άμμος_Άνδρου (S. Aegean)",
        "lat": 37.8755,
        "lng": 24.7584,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπατσί_Άνδρου (S. Aegean)",
        "lat": 37.8584,
        "lng": 24.785,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δελαβόγια_Άνδρου (S. Aegean)",
        "lat": 37.848,
        "lng": 24.7905,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόρθι_Άνδρου (S. Aegean)",
        "lat": 37.7692,
        "lng": 24.9537,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Παραπόρτι_Άνδρου (S. Aegean)",
        "lat": 37.83637,
        "lng": 24.94176,
        "pollution": 0.66,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νειμπορειό_Άνδρου (S. Aegean)",
        "lat": 37.8422,
        "lng": 24.935,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σπαθί_Κέας (S. Aegean)",
        "lat": 37.6466,
        "lng": 24.4017,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Οτζιάς_Κέας (S. Aegean)",
        "lat": 37.67483,
        "lng": 24.35047,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γιαλισκάρι_Κέας (S. Aegean)",
        "lat": 37.66249,
        "lng": 24.32136,
        "pollution": 0.63,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδι_Κέας (S. Aegean)",
        "lat": 37.65815,
        "lng": 24.31457,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ποίσσες_Κέας (S. Aegean)",
        "lat": 37.59981,
        "lng": 24.2766,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Κούνδουρου_Κέας (S. Aegean)",
        "lat": 37.5807,
        "lng": 24.2787,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Κυριακή_Μήλου (S. Aegean)",
        "lat": 36.66992,
        "lng": 24.49687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παλαιοχώρι_Μήλου (S. Aegean)",
        "lat": 36.67479,
        "lng": 24.51858,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαγκάδα_Μήλου (S. Aegean)",
        "lat": 36.72481,
        "lng": 24.44164,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παπικίνου_Μήλου (S. Aegean)",
        "lat": 36.72133,
        "lng": 24.45856,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλαθένια_Μήλου (S. Aegean)",
        "lat": 36.7543,
        "lng": 24.4127,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Πολλώνια_Μήλου (S. Aegean)",
        "lat": 36.7672,
        "lng": 24.5266,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Προβατάς_Μήλου (S. Aegean)",
        "lat": 36.66954,
        "lng": 24.44759,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χιβαδολίμνη_Μήλου (S. Aegean)",
        "lat": 36.6892,
        "lng": 24.4456,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14655,
        "lng": 24.51806,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβαδάκια_Σερίφου (S. Aegean)",
        "lat": 37.13938,
        "lng": 24.51525,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Σερίφου (S. Aegean)",
        "lat": 37.15566,
        "lng": 24.53234,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Σερίφου (S. Aegean)",
        "lat": 37.16115,
        "lng": 24.52299,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σερίφου (S. Aegean)",
        "lat": 37.20371,
        "lng": 24.51253,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Συκαμιά_Σερίφου (S. Aegean)",
        "lat": 37.19652,
        "lng": 24.47432,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Αβέσαλος_Σερίφου (S. Aegean)",
        "lat": 37.16192,
        "lng": 24.43633,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Μέγα_Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14063,
        "lng": 24.43133,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουταλάς_Σερίφου (S. Aegean)",
        "lat": 37.1377,
        "lng": 24.4559,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γάνεμα_Σερίφου (S. Aegean)",
        "lat": 37.13712,
        "lng": 24.46259,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρες_Σίφνου (S. Aegean)",
        "lat": 36.9899,
        "lng": 24.67757,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βαθύ_Σίφνου (S. Aegean)",
        "lat": 36.93286,
        "lng": 24.68796,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χρυσοπηγή_Σίφνου (S. Aegean)",
        "lat": 36.9392,
        "lng": 24.7451,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σίφνου (S. Aegean)",
        "lat": 36.93099,
        "lng": 24.72862,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χερσόνησος_Σίφνου (S. Aegean)",
        "lat": 37.0341,
        "lng": 24.65101,
        "pollution": 0.32,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριός_Πάρου (S. Aegean)",
        "lat": 37.09671,
        "lng": 25.14178,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Πάρου (S. Aegean)",
        "lat": 37.09393,
        "lng": 25.15473,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παροικιά_Πάρου (S. Aegean)",
        "lat": 37.08214,
        "lng": 25.14548,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράσπορος_Πάρου (S. Aegean)",
        "lat": 37.0756,
        "lng": 25.1342,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαραλυκή_Αντιπάρου (S. Aegean)",
        "lat": 37.03611,
        "lng": 25.0829,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Πάρου (S. Aegean)",
        "lat": 37.03177,
        "lng": 25.09769,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Πάρου (S. Aegean)",
        "lat": 36.99653,
        "lng": 25.13634,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φάραγγας_Πάρου (S. Aegean)",
        "lat": 36.98623,
        "lng": 25.15578,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δρυός_Πάρου (S. Aegean)",
        "lat": 37.00226,
        "lng": 25.22749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μάρπησσα_Πάρου (S. Aegean)",
        "lat": 37.01039,
        "lng": 25.24173,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσερδάκια_Πάρου (S. Aegean)",
        "lat": 37.015,
        "lng": 25.2502,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Μάρπησσας_Πάρου (S. Aegean)",
        "lat": 37.02771,
        "lng": 25.25187,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λογαράς_Πάρου (S. Aegean)",
        "lat": 37.0332,
        "lng": 25.2556,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Λιβάδι_Πάρου (S. Aegean)",
        "lat": 37.03566,
        "lng": 25.2589,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σάντα_Μαρία_Πάρου (S. Aegean)",
        "lat": 37.13115,
        "lng": 25.27723,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολυμπήθρες_Πάρου (S. Aegean)",
        "lat": 37.1291,
        "lng": 25.2153,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μοναστήρι__(Αη_Γιάννης_Δέτης)_Πάρου (S. Aegean)",
        "lat": 37.14634,
        "lng": 25.22474,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρι_Θήρας (S. Aegean)",
        "lat": 36.3765,
        "lng": 25.4863,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μονόλιθος_Θήρας (S. Aegean)",
        "lat": 36.4123,
        "lng": 25.48341,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΑΡΚΕΤΑ ΦΥΚΙΑ ΕΝΤΟΣ ΚΑΙ ΕΚΤΟΣ)"
    },
    {
        "name": "Αμμούδι_Θήρας (S. Aegean)",
        "lat": 36.4606,
        "lng": 25.37053,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλυχάδα_Θήρας (S. Aegean)",
        "lat": 36.33862,
        "lng": 25.432,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ (ΕΛΑΧΙΣΤΑ ΘΟΛΑ)"
    },
    {
        "name": "Περίσσα_1_Θήρας (S. Aegean)",
        "lat": 36.3391,
        "lng": 25.4538,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Περίσσα_2_Θήρας (S. Aegean)",
        "lat": 36.34974,
        "lng": 25.47004,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (2 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Ίου_Ιητών (S. Aegean)",
        "lat": 36.72539,
        "lng": 25.27292,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Τζαμαρία_Ιητών (S. Aegean)",
        "lat": 36.72437,
        "lng": 25.26453,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Κουμπάρα_Ιητών (S. Aegean)",
        "lat": 36.72518,
        "lng": 25.25589,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Αγία_Θεοδότη_Ιητών (S. Aegean)",
        "lat": 36.75388,
        "lng": 25.32804,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Ιητών (S. Aegean)",
        "lat": 36.73678,
        "lng": 25.365,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Φανάρι_Ιητών (S. Aegean)",
        "lat": 36.70389,
        "lng": 25.386,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάλαμος_Ιητών (S. Aegean)",
        "lat": 36.6937,
        "lng": 25.3805,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_Ανατολικά_Ιητών (S. Aegean)",
        "lat": 36.65768,
        "lng": 25.37262,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_2_Ιητών (S. Aegean)",
        "lat": 36.65912,
        "lng": 25.36922,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_1_Ιητών (S. Aegean)",
        "lat": 36.65774,
        "lng": 25.36511,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μυλοπότας_Ιητών (S. Aegean)",
        "lat": 36.71151,
        "lng": 25.29546,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Αλοπρόνοια_Σικίνου (S. Aegean)",
        "lat": 36.6762,
        "lng": 25.1436,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λειβάδι_–_Πλύστρες_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5425,
        "lng": 26.3431,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τζανάκι_–_Στεφανίδα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.53997,
        "lng": 26.34035,
        "pollution": 0.52,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Κωνσταντίνος_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5281,
        "lng": 26.3533,
        "pollution": 0.48,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέρα_Γιαλός_Αστυπαλαίας (S. Aegean)",
        "lat": 36.54881,
        "lng": 26.35312,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_2_Αστυπαλαίας (S. Aegean)",
        "lat": 36.56079,
        "lng": 26.35451,
        "pollution": 0.36,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ (ΠΕΤΡΕΛΑΙΟΦΟΡΟ ΤΗΣ ΔΕΗ ΕΡΙΞΕ DIESEL ΣΤΗ ΘΑΛΑΣΣΑ,ΤΟ ΜΑΖΕΨΑΝ 20/8/17)"
    },
    {
        "name": "Μαλτεζάνα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5758,
        "lng": 26.3844,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοίνωντας_Αστυπαλαίας (S. Aegean)",
        "lat": 36.57651,
        "lng": 26.39142,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλεφούτι_Λέρου (S. Aegean)",
        "lat": 37.18853,
        "lng": 26.81606,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλίντα_Λέρου (S. Aegean)",
        "lat": 37.16249,
        "lng": 26.83595,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριθώνιο_Λέρου (S. Aegean)",
        "lat": 37.15674,
        "lng": 26.84251,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Λέρου (S. Aegean)",
        "lat": 37.15705,
        "lng": 26.84933,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βρωμόλιθος_Λέρου (S. Aegean)",
        "lat": 37.14571,
        "lng": 26.85997,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξηρόκαμπος_Λέρου (S. Aegean)",
        "lat": 37.1086,
        "lng": 26.8694,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουλούκι_Λέρου (S. Aegean)",
        "lat": 37.12657,
        "lng": 26.84475,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γούρνα_–_Δρυμώνας_Λέρου (S. Aegean)",
        "lat": 37.14715,
        "lng": 26.831,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Παντέλι_Λέρου (S. Aegean)",
        "lat": 37.1497,
        "lng": 26.8619,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Καρπάθου (S. Aegean)",
        "lat": 35.45388,
        "lng": 27.16655,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμωπή_Καρπάθου (S. Aegean)",
        "lat": 35.47262,
        "lng": 27.19413,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πηγάδια_Καρπάθου (S. Aegean)",
        "lat": 35.50978,
        "lng": 27.20644,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Νικόλαος_Φοινίκι_Καρπάθου (S. Aegean)",
        "lat": 35.4918,
        "lng": 27.11712,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Απέλλα_Καρπάθου (S. Aegean)",
        "lat": 35.6025,
        "lng": 27.1594,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Διαφάνι_Καρπάθου (S. Aegean)",
        "lat": 35.75662,
        "lng": 27.21003,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εμπορειός_Κάσου (S. Aegean)",
        "lat": 35.41673,
        "lng": 26.93113,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαφάτη_Μυκόνου (S. Aegean)",
        "lat": 37.4418,
        "lng": 25.4223,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλό_Λιβάδι_Μυκόνου (S. Aegean)",
        "lat": 37.4339,
        "lng": 25.40708,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ελιά_Μυκόνου (S. Aegean)",
        "lat": 37.4223,
        "lng": 25.3902,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγράρι_Μυκόνου (S. Aegean)",
        "lat": 37.42074,
        "lng": 25.38326,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλιντρί_Μυκόνου (S. Aegean)",
        "lat": 37.41466,
        "lng": 25.36904,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μυκόνου (S. Aegean)",
        "lat": 37.4691,
        "lng": 25.3182,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ορνός_Μυκόνου (S. Aegean)",
        "lat": 37.42248,
        "lng": 25.32337,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαρού_Μυκόνου (S. Aegean)",
        "lat": 37.4154,
        "lng": 25.3376,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_1_Μυκόνου (S. Aegean)",
        "lat": 37.41394,
        "lng": 25.34419,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαμοπόδι_Μυκόνου (S. Aegean)",
        "lat": 37.41,
        "lng": 25.35679,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_2_Μυκόνου (S. Aegean)",
        "lat": 37.4091,
        "lng": 25.3481,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράγκα_Μυκόνου (S. Aegean)",
        "lat": 37.40768,
        "lng": 25.34937,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ερμούπολη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4424,
        "lng": 24.9461,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-8 BF),ΘΟΛΑ (ΛΟΓΩ ΠΟΛΎ ΙΣΧΥΡΟΥ ΚΥΜΑΤΙΣΜΟΥ),Η ΠΑΡΟΥΣΑ ΠΑΡΑΛΙΑ ΕΊΝΑΙ ΣΧΕΔΟΝ ΕΓΚΑΤΑΛΕΛΗΜΕΝΗ-ΙΣΩΣ Η ΠΑΡΑΛΙΑ ΝΑ ΜΗΝ ΧΡΗΣΙΜΟΠΟΙΕΙΤΑΙ ΠΛΕΟΝ ΔΙΟΤΙ ΠΟΛΎ ΛΙΓΟΣ ΚΟΣΜΟΣ ΚΑΝΕΙ ΜΠΑΝΙΟ ΕΚΕΙ"
    },
    {
        "name": "Αστέρια_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4466,
        "lng": 24.9474,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (7-8 BF),ΘΟΛΑ (ΛΟΓΩ ΙΣΧΥΡΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαχνό_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.393,
        "lng": 24.8842,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλισσάς_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.42169,
        "lng": 24.8776,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-8 BF),ΘΟΛΑ (ΛΟΓΩ ΠΟΛΎ ΙΣΧΥΡΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Κίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.44623,
        "lng": 24.90012,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ (ΘΑΛΑΣΣΑ ΠΟΛΎ ΤΑΡΑΓΜΕΝΗ)"
    },
    {
        "name": "Δελφίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.45846,
        "lng": 24.89792,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΘΟΛΑ (ΛΟΓΩ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Μικρή_Κολυμπήθρα_Τήνου (S. Aegean)",
        "lat": 37.6309,
        "lng": 25.1452,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Καβαλουρκό_Τήνου (S. Aegean)",
        "lat": 37.65948,
        "lng": 25.06085,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ)"
    },
    {
        "name": "Όρμος_Ιστερνιών_Τήνου (S. Aegean)",
        "lat": 37.61451,
        "lng": 25.0434,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ 'Η ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΑ)"
    },
    {
        "name": "Όρμος_Γιαννάκη_Τήνου (S. Aegean)",
        "lat": 37.59538,
        "lng": 25.06749,
        "pollution": 0.65,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Καλύβια_Τήνου (S. Aegean)",
        "lat": 37.5915,
        "lng": 25.0734,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Άγιος_Πέτρος_Τήνου (S. Aegean)",
        "lat": 37.5877,
        "lng": 25.0841,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Άγιος_Ρωμανός_Τήνου (S. Aegean)",
        "lat": 37.57195,
        "lng": 25.1101,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Κιόνια_Τήνου (S. Aegean)",
        "lat": 37.5519,
        "lng": 25.14,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Σταυρός_Τήνου (S. Aegean)",
        "lat": 37.54512,
        "lng": 25.14902,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΑ)"
    },
    {
        "name": "Καλάμια_Τήνου (S. Aegean)",
        "lat": 37.54058,
        "lng": 25.15439,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΑ)"
    },
    {
        "name": "Άγιος_Φωκάς_Τήνου (S. Aegean)",
        "lat": 37.5307,
        "lng": 25.1791,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Τήνου (S. Aegean)",
        "lat": 37.53147,
        "lng": 25.21032,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Άγιος_Γιάννης_Τήνου (S. Aegean)",
        "lat": 37.53382,
        "lng": 25.21932,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ)"
    },
    {
        "name": "Αγκάλη_Φολεγάνδρου (S. Aegean)",
        "lat": 36.63085,
        "lng": 24.89396,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ, ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ "
    },
    {
        "name": "Καραβοστάσι_Φολεγάνδρου (S. Aegean)",
        "lat": 36.6154,
        "lng": 24.9482,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ, ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ "
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Κύθνου (S. Aegean)",
        "lat": 37.46162,
        "lng": 24.43371,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλη_Ποτάμια_Κύθνου (S. Aegean)",
        "lat": 37.4597,
        "lng": 24.42909,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοινάρι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44502,
        "lng": 24.4267,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44159,
        "lng": 24.4258,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόκριση_Κύθνου (S. Aegean)",
        "lat": 37.4141,
        "lng": 24.37898,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κανάλα_Κύθνου (S. Aegean)",
        "lat": 37.34634,
        "lng": 24.43193,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέριχας_Κύθνου (S. Aegean)",
        "lat": 37.38857,
        "lng": 24.39688,
        "pollution": 0.21,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Δέκας_Κιμώλου (S. Aegean)",
        "lat": 36.7851,
        "lng": 24.5312,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαμίτσι_Κιμώλου (S. Aegean)",
        "lat": 36.77429,
        "lng": 24.54621,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πράσσα_Κιμώλου (S. Aegean)",
        "lat": 36.8245,
        "lng": 24.6003,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπονάτσα_Κιμώλου (S. Aegean)",
        "lat": 36.77588,
        "lng": 24.55013,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Κιμώλου (S. Aegean)",
        "lat": 36.77735,
        "lng": 24.55759,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλήμα_Κιμώλου (S. Aegean)",
        "lat": 36.79943,
        "lng": 24.5899,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Γούπα_Κιμώλου (S. Aegean)",
        "lat": 36.79008,
        "lng": 24.58181,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Κιμώλου (S. Aegean)",
        "lat": 36.78584,
        "lng": 24.57815,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εννιάς_Κιμώλου (S. Aegean)",
        "lat": 36.77711,
        "lng": 24.56718,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Αιγιάλης_Αμοργού (S. Aegean)",
        "lat": 36.90456,
        "lng": 25.97747,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Παύλος_Αμοργού (S. Aegean)",
        "lat": 36.87892,
        "lng": 25.93107,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλοταρίτισσα_Αμοργού (S. Aegean)",
        "lat": 36.79318,
        "lng": 25.74338,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτέζη_Αμοργού (S. Aegean)",
        "lat": 36.83604,
        "lng": 25.85338,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάτω_Ακρωτήρι_Αμοργού (S. Aegean)",
        "lat": 36.82658,
        "lng": 25.85745,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξυλοκερατιδίο_Αμοργού (S. Aegean)",
        "lat": 36.82948,
        "lng": 25.86592,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Καλάθου_–_Θολάρι_Ρόδου (S. Aegean)",
        "lat": 36.12678,
        "lng": 28.07079,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλήχα_Ρόδου (S. Aegean)",
        "lat": 36.1078,
        "lng": 28.06829,
        "pollution": 0.3,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλος_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.0956,
        "lng": 28.0858,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρός_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.08593,
        "lng": 28.0882,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πεύκοι_Ρόδου (S. Aegean)",
        "lat": 36.07064,
        "lng": 28.05183,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_Ρόδου (S. Aegean)",
        "lat": 36.07588,
        "lng": 28.01868,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γλύστρα_Ρόδου (S. Aegean)",
        "lat": 36.06581,
        "lng": 27.99549,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_3_Ρόδου (S. Aegean)",
        "lat": 36.06274,
        "lng": 27.99257,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_2_Ρόδου (S. Aegean)",
        "lat": 36.053,
        "lng": 27.9745,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_1_Ρόδου (S. Aegean)",
        "lat": 36.0494,
        "lng": 27.9694,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κιοτάρι_Ρόδου (S. Aegean)",
        "lat": 36.0428,
        "lng": 27.9492,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γεννάδι_Ρόδου (S. Aegean)",
        "lat": 36.0194,
        "lng": 27.9294,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιά_Ρόδου (S. Aegean)",
        "lat": 35.9575,
        "lng": 27.8839,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλημμύρι_Ρόδου (S. Aegean)",
        "lat": 35.92136,
        "lng": 27.84504,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πρασονήσι_Ρόδου (S. Aegean)",
        "lat": 35.88875,
        "lng": 27.7762,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χαράκι_Ρόδου (S. Aegean)",
        "lat": 36.1664,
        "lng": 28.0944,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Αγάθη_Ρόδου (S. Aegean)",
        "lat": 36.1756,
        "lng": 28.0986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Στεγνά_Ρόδου (S. Aegean)",
        "lat": 36.20531,
        "lng": 28.13992,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσαμπίκα_Ρόδου (S. Aegean)",
        "lat": 36.229,
        "lng": 28.1491,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_–_Καβουράκια_Ρόδου (S. Aegean)",
        "lat": 36.39834,
        "lng": 28.23213,
        "pollution": 0.21,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Ρόδου (S. Aegean)",
        "lat": 36.40443,
        "lng": 28.2284,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αζόλιμνος_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4105,
        "lng": 24.96419,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ(6-7BF),ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Αγκαθωπές_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3852,
        "lng": 24.881,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ(6-7BF),ΘΟΛΑ(ΥΨΗΛΟΣ ΚΥΜΑΤΙΣΜΟΣ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Κόμητο_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.37692,
        "lng": 24.88273,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ(6-8BF),ΘΟΛΑ(ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Μέγας_Γιαλός_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3787,
        "lng": 24.90943,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ(ΠΑΡΑ ΤΟΝ ΚΥΜΑΤΙΣΜΟ)"
    },
    {
        "name": "Βάρη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38977,
        "lng": 24.94531,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ(6-7BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάρη_–_Αχλάδι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38803,
        "lng": 24.94102,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ(6-7BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Φάμπρικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39214,
        "lng": 24.95303,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ(6-7BF),ΘΟΛΑ(ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Βάγια_Πάτμου (S. Aegean)",
        "lat": 37.34983,
        "lng": 26.57357,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάμπος_Πάτμου (S. Aegean)",
        "lat": 37.35069,
        "lng": 26.56664,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγριολίβαδο_Πάτμου (S. Aegean)",
        "lat": 37.3417,
        "lng": 26.55568,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μελόι_Πάτμου (S. Aegean)",
        "lat": 37.3306,
        "lng": 26.5547,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σκάλα_Πάτμου (S. Aegean)",
        "lat": 37.3258,
        "lng": 26.5433,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γροίκος_Πάτμου (S. Aegean)",
        "lat": 37.30267,
        "lng": 26.56095,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέτρα_Πάτμου (S. Aegean)",
        "lat": 37.2944,
        "lng": 26.5606,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ ΣΤΗΝ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Ψιλή_Άμμος_Πάτμου (S. Aegean)",
        "lat": 37.27942,
        "lng": 26.54536,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Μαράθι_Πάτμου (S. Aegean)",
        "lat": 37.36722,
        "lng": 26.72549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χοχλάκι_Νισύρου (S. Aegean)",
        "lat": 36.60921,
        "lng": 27.12986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιές_Νισύρου (S. Aegean)",
        "lat": 36.6006,
        "lng": 27.2019,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παχιά_Άμμος_Νισύρου (S. Aegean)",
        "lat": 36.59035,
        "lng": 27.20795,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πάλοι_Νισύρου (S. Aegean)",
        "lat": 36.61835,
        "lng": 27.17334,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ"
    },
    {
        "name": "Βίντζι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.10799,
        "lng": 25.37404,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0987,
        "lng": 25.375,
        "pollution": 0.15,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μουτσούνα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07792,
        "lng": 25.58692,
        "pollution": 0.26,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόλλων_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.17986,
        "lng": 25.55234,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγιάσσος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.96564,
        "lng": 25.42549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Λιόφαγος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02164,
        "lng": 25.3718,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02739,
        "lng": 25.37009,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.06829,
        "lng": 25.35549,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Προκόπιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07386,
        "lng": 25.35087,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσιγούρη_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86502,
        "lng": 25.51659,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Άμμος_Μερσίνι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.8726,
        "lng": 25.51016,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Ηρακλειάς_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86214,
        "lng": 25.46931,
        "pollution": 0.48,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φανό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9359,
        "lng": 25.61615,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόρι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.945,
        "lng": 25.6207,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93155,
        "lng": 25.60261,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λουτρό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9315,
        "lng": 25.5963,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατιά_Πούντα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93634,
        "lng": 25.61986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμούδες_Ρόδου (S. Aegean)",
        "lat": 36.36851,
        "lng": 28.22299,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άντονι_Κουίν_Ρόδου (S. Aegean)",
        "lat": 36.3217,
        "lng": 28.2092,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βίγλα_Ρόδου (S. Aegean)",
        "lat": 36.3064,
        "lng": 28.1908,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καθαρά_Φαληρακίου_Ρόδου (S. Aegean)",
        "lat": 36.33361,
        "lng": 28.20818,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλλιθέα_Ρόδου (S. Aegean)",
        "lat": 36.3785,
        "lng": 28.23811,
        "pollution": 0.42,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόκκινα_–_Γούρνες_Ρόδου (S. Aegean)",
        "lat": 36.37657,
        "lng": 28.23749,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαδικό_Ρόδου (S. Aegean)",
        "lat": 36.32024,
        "lng": 28.20553,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαντώματα_Ρόδου (S. Aegean)",
        "lat": 36.3297,
        "lng": 28.2114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαύρος_Κάβος_–_Αγκάλι_Ρόδου (S. Aegean)",
        "lat": 36.37392,
        "lng": 28.23228,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τραουνού_Ρόδου (S. Aegean)",
        "lat": 36.31,
        "lng": 28.1942,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_1_Ρόδου (S. Aegean)",
        "lat": 36.34439,
        "lng": 28.20541,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_2_Ρόδου (S. Aegean)",
        "lat": 36.3639,
        "lng": 28.2192,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_3_Ρόδου (S. Aegean)",
        "lat": 36.35906,
        "lng": 28.21441,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σορώνη_Ρόδου (S. Aegean)",
        "lat": 36.37145,
        "lng": 27.99917,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Σύμης (S. Aegean)",
        "lat": 36.6235,
        "lng": 27.87029,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Σύμης (S. Aegean)",
        "lat": 36.59816,
        "lng": 27.87114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Ν.Ο.Σ._Σύμης (S. Aegean)",
        "lat": 36.61853,
        "lng": 27.83829,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Νημπορειού_Σύμης (S. Aegean)",
        "lat": 36.62147,
        "lng": 27.82086,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαραθούντα_Σύμης (S. Aegean)",
        "lat": 36.56613,
        "lng": 27.86227,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νανού_Σύμης (S. Aegean)",
        "lat": 36.58244,
        "lng": 27.85952,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νότια_Ακτή_Πέδι_Σύμης (S. Aegean)",
        "lat": 36.61322,
        "lng": 27.85668,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέδι_Άγιος_Νικόλαος_Σύμης (S. Aegean)",
        "lat": 36.61479,
        "lng": 27.86873,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κέδρος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09767,
        "lng": 25.8035,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σταυρός_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09988,
        "lng": 25.79601,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρίβα_Θηρασιάς_Θήρας (S. Aegean)",
        "lat": 36.4539,
        "lng": 25.3436,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Αργινώντα_Καλυμνίων (S. Aegean)",
        "lat": 37.0151,
        "lng": 26.9676,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Εμπορειός_Καλυμνίων (S. Aegean)",
        "lat": 37.04605,
        "lng": 26.92937,
        "pollution": 0.36,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Θέρμα_Καλυμνίων (S. Aegean)",
        "lat": 36.93882,
        "lng": 26.98734,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καντούνι_Καλυμνίων (S. Aegean)",
        "lat": 36.97013,
        "lng": 26.93423,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Μασούρι_Μυρτιών_Καλυμνίων (S. Aegean)",
        "lat": 36.9975,
        "lng": 26.93518,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μυρτιές_Καλυμνίων (S. Aegean)",
        "lat": 36.98971,
        "lng": 26.93102,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Νήσος_Τέλενδος_Καλυμνίων (S. Aegean)",
        "lat": 36.9997,
        "lng": 26.92306,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Νήσος_Ψέριμος_Καλυμνίων (S. Aegean)",
        "lat": 36.93278,
        "lng": 27.13332,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιεντού_Λειψών (S. Aegean)",
        "lat": 37.29757,
        "lng": 26.76388,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_2_Κω (S. Aegean)",
        "lat": 36.8903,
        "lng": 27.1831,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_1_Κω (S. Aegean)",
        "lat": 36.8806,
        "lng": 27.1453,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ ΦΥΚΙΑ ΕΞΩ ΣΤΗΝ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Τρούλλος_Κω (S. Aegean)",
        "lat": 36.8606,
        "lng": 27.1114,
        "pollution": 0.39,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαστιχάρι_Κω (S. Aegean)",
        "lat": 36.8489,
        "lng": 27.07397,
        "pollution": 0.33,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ ΦΥΚΙΑ ΕΚΤΟΣ ΤΗΣ ΘΑΛΑΣΣΑΣ ΣΤΗΝ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Κρητικά_1_Κω (S. Aegean)",
        "lat": 36.9108,
        "lng": 27.2828,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κρητικά_2_Κω (S. Aegean)",
        "lat": 36.9019,
        "lng": 27.2856,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ ΕΚΤΟΣ ΤΗΣ ΘΑΛΑΣΣΑΣ)"
    },
    {
        "name": "Ακταίον_Κω (S. Aegean)",
        "lat": 36.88789,
        "lng": 27.30578,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αναβόλια_Κω (S. Aegean)",
        "lat": 36.8867,
        "lng": 27.3081,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ ΕΚΤΟΣ ΤΗΣ ΘΑΛΑΣΣΑΣ)"
    },
    {
        "name": "Ψαλίδι_Κω (S. Aegean)",
        "lat": 36.88622,
        "lng": 27.33062,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ ΦΥΚΙΑ ΣΤΗΝ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Πευκοκεφαλή_2_Κω (S. Aegean)",
        "lat": 36.8772,
        "lng": 27.3494,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πευκοκεφαλή_1_Κω (S. Aegean)",
        "lat": 36.8742,
        "lng": 27.3517,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Φωκάς_Κω (S. Aegean)",
        "lat": 36.8589,
        "lng": 27.3542,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σκέθριο_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.73497,
        "lng": 26.97198,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράδεισος_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.76083,
        "lng": 27.00829,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άκρο_Χελώνας_Κω (S. Aegean)",
        "lat": 36.7567,
        "lng": 27.1008,
        "pollution": 0.44,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γουρνιάτης_Κω (S. Aegean)",
        "lat": 36.75784,
        "lng": 27.11132,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καρδάμαινα_Κω (S. Aegean)",
        "lat": 36.77991,
        "lng": 27.14237,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βουνό_Κω (S. Aegean)",
        "lat": 36.8114,
        "lng": 27.1806,
        "pollution": 0.44,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μεγίστης (S. Aegean)",
        "lat": 36.165,
        "lng": 29.5983,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μανδράκι_Μεγίστης (S. Aegean)",
        "lat": 36.14752,
        "lng": 29.59891,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Ρω_Μεγίστης (S. Aegean)",
        "lat": 36.1531,
        "lng": 29.5053,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Μεγίστης (S. Aegean)",
        "lat": 36.15888,
        "lng": 29.59582,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Θεολόγος_Ρόδου (S. Aegean)",
        "lat": 36.38741,
        "lng": 28.03425,
        "pollution": 0.33,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάγιες_Ρόδου (S. Aegean)",
        "lat": 36.4092,
        "lng": 28.0886,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρεμαστή_Ρόδου (S. Aegean)",
        "lat": 36.4186,
        "lng": 28.1167,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_1_Ρόδου (S. Aegean)",
        "lat": 36.4225,
        "lng": 28.1461,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_2_Ρόδου (S. Aegean)",
        "lat": 36.4194,
        "lng": 28.1767,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ιξιά_1_Ρόδου (S. Aegean)",
        "lat": 36.42269,
        "lng": 28.19053,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ιξιά_2_Ρόδου (S. Aegean)",
        "lat": 36.425,
        "lng": 28.1944,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρητικά_Ρόδου (S. Aegean)",
        "lat": 36.4317,
        "lng": 28.2008,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ενυδρείου_1_Ρόδου (S. Aegean)",
        "lat": 36.44989,
        "lng": 28.21474,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ενυδρείου_3_Ρόδου (S. Aegean)",
        "lat": 36.45342,
        "lng": 28.2248,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ενυδρείου_2_Ρόδου (S. Aegean)",
        "lat": 36.456,
        "lng": 28.21906,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ζέφυρος_Ρόδου (S. Aegean)",
        "lat": 36.42885,
        "lng": 28.23475,
        "pollution": 0.24,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_Ρόδου (S. Aegean)",
        "lat": 36.29156,
        "lng": 28.18095,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_–_Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.25659,
        "lng": 28.16776,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.2489,
        "lng": 28.1669,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Έριστος_Τήλου (S. Aegean)",
        "lat": 36.43273,
        "lng": 27.3501,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Λιβάδια_Τήλου (S. Aegean)",
        "lat": 36.4122,
        "lng": 27.3897,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόνταμος_Χάλκης (S. Aegean)",
        "lat": 36.22225,
        "lng": 27.60498,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρούκουνας_Ανάφης (S. Aegean)",
        "lat": 36.3472,
        "lng": 25.79607,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλεισίδι_Ανάφης (S. Aegean)",
        "lat": 36.34455,
        "lng": 25.77716,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.21,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σπαθί_Κέας (S. Aegean)",
        "lat": 37.6466,
        "lng": 24.4017,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εννιάς_Κιμώλου (S. Aegean)",
        "lat": 36.77711,
        "lng": 24.56718,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΓΑΛΗ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ(6-7BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φελλός_Άνδρου (S. Aegean)",
        "lat": 37.89603,
        "lng": 24.71101,
        "pollution": 0.61,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Πέτρος_Άνδρου (S. Aegean)",
        "lat": 37.8782,
        "lng": 24.7536,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Χρυσή_Άμμος_Άνδρου (S. Aegean)",
        "lat": 37.8755,
        "lng": 24.7584,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπατσί_Άνδρου (S. Aegean)",
        "lat": 37.8584,
        "lng": 24.785,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δελαβόγια_Άνδρου (S. Aegean)",
        "lat": 37.848,
        "lng": 24.7905,
        "pollution": 0.74,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόρθι_Άνδρου (S. Aegean)",
        "lat": 37.7692,
        "lng": 24.9537,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραπόρτι_Άνδρου (S. Aegean)",
        "lat": 37.83637,
        "lng": 24.94176,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νειμπορειό_Άνδρου (S. Aegean)",
        "lat": 37.8422,
        "lng": 24.935,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδι_Κέας (S. Aegean)",
        "lat": 37.65815,
        "lng": 24.31457,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γιαλισκάρι_Κέας (S. Aegean)",
        "lat": 37.66249,
        "lng": 24.32136,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Οτζιάς_Κέας (S. Aegean)",
        "lat": 37.67483,
        "lng": 24.35047,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σπαθί_Κέας (S. Aegean)",
        "lat": 37.6466,
        "lng": 24.4017,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ποίσσες_Κέας (S. Aegean)",
        "lat": 37.59981,
        "lng": 24.2766,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΕΚΤΑΚΤΑ ΠΕΡΙΣΤΑΤΙΚΑ (Η ΒΥΘΙΣΗ ΤΟΥ \"ΑΓΙΑ ΖΩΝΗ ΙΙ\" ΣΤΟ ΣΑΡΩΝΙΚΟ ΣΤΙΣ 10/9 ΕΝΔΕΧΕΤΑΙ ΝΑ ΕΠΗΡΕΑΖΕΙ ΚΑΙ ΤΙΣ ΔΥΤΙΚΕΣ ΑΚΤΕΣ ΤΗΣ ΚΕΑΣ-ΔΕΝ ΔΙΑΠΙΣΤΩΘΗΚΑΝ ΟΡΑΤΑ ΣΗΜΑΔΙΑ ΡΥΠΑΝΣΗΣ ΌΠΩΣ ΠΙΣΣΑ ΚΑΙ ΚΗΛΙΔΕΣ ΚΑΤΆ ΤΗΝ ΔΕΙΓΜΑΤΟΛΗΨΙΑ)"
    },
    {
        "name": "Ακτή_Κούνδουρου_Κέας (S. Aegean)",
        "lat": 37.5807,
        "lng": 24.2787,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΕΚΤΑΚΤΑ ΠΕΡΙΣΤΑΤΙΚΑ (Η ΒΥΘΙΣΗ ΤΟΥ \"ΑΓΙΑ ΖΩΝΗ ΙΙ\" ΣΤΟ ΣΑΡΩΝΙΚΟ ΣΤΙΣ 10/9 ΕΝΔΕΧΕΤΑΙ ΝΑ ΕΠΗΡΕΑΖΕΙ ΚΑΙ ΤΙΣ ΔΥΤΙΚΕΣ ΑΚΤΕΣ ΤΗΣ ΚΕΑΣ-ΔΕΝ ΔΙΑΠΙΣΤΩΘΗΚΑΝ ΟΡΑΤΑ ΣΗΜΑΔΙΑ ΡΥΠΑΝΣΗΣ ΌΠΩΣ ΠΙΣΣΑ ΚΑΙ ΚΗΛΙΔΕΣ ΚΑΤΆ ΤΗΝ ΔΕΙΓΜΑΤΟΛΗΨΙΑ)"
    },
    {
        "name": "Αγία_Κυριακή_Μήλου (S. Aegean)",
        "lat": 36.66992,
        "lng": 24.49687,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παλαιοχώρι_Μήλου (S. Aegean)",
        "lat": 36.67479,
        "lng": 24.51858,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαγκάδα_Μήλου (S. Aegean)",
        "lat": 36.72481,
        "lng": 24.44164,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παπικίνου_Μήλου (S. Aegean)",
        "lat": 36.72133,
        "lng": 24.45856,
        "pollution": 0.15,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλαθένια_Μήλου (S. Aegean)",
        "lat": 36.7543,
        "lng": 24.4127,
        "pollution": 0.33,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πολλώνια_Μήλου (S. Aegean)",
        "lat": 36.7672,
        "lng": 24.5266,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Προβατάς_Μήλου (S. Aegean)",
        "lat": 36.66954,
        "lng": 24.44759,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χιβαδολίμνη_Μήλου (S. Aegean)",
        "lat": 36.6892,
        "lng": 24.4456,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14655,
        "lng": 24.51806,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Σερίφου (S. Aegean)",
        "lat": 37.15566,
        "lng": 24.53234,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Σερίφου (S. Aegean)",
        "lat": 37.16115,
        "lng": 24.52299,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σερίφου (S. Aegean)",
        "lat": 37.20371,
        "lng": 24.51253,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Συκαμιά_Σερίφου (S. Aegean)",
        "lat": 37.19652,
        "lng": 24.47432,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Αβέσαλος_Σερίφου (S. Aegean)",
        "lat": 37.16192,
        "lng": 24.43633,
        "pollution": 0.44,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Μέγα_Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14063,
        "lng": 24.43133,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουταλάς_Σερίφου (S. Aegean)",
        "lat": 37.1377,
        "lng": 24.4559,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γάνεμα_Σερίφου (S. Aegean)",
        "lat": 37.13712,
        "lng": 24.46259,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβαδάκια_Σερίφου (S. Aegean)",
        "lat": 37.13938,
        "lng": 24.51525,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βαθύ_Σίφνου (S. Aegean)",
        "lat": 36.93286,
        "lng": 24.68796,
        "pollution": 0.96,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ ΣΤΗΝ ΑΚΤΗ)"
    },
    {
        "name": "Χερσόνησος_Σίφνου (S. Aegean)",
        "lat": 37.0341,
        "lng": 24.65101,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σίφνου (S. Aegean)",
        "lat": 36.93099,
        "lng": 24.72862,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρες_Σίφνου (S. Aegean)",
        "lat": 36.9899,
        "lng": 24.67757,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χρυσοπηγή_Σίφνου (S. Aegean)",
        "lat": 36.9392,
        "lng": 24.7451,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριός_Πάρου (S. Aegean)",
        "lat": 37.09671,
        "lng": 25.14178,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Πάρου (S. Aegean)",
        "lat": 37.09393,
        "lng": 25.15473,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παροικιά_Πάρου (S. Aegean)",
        "lat": 37.08214,
        "lng": 25.14548,
        "pollution": 0.43,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράσπορος_Πάρου (S. Aegean)",
        "lat": 37.0756,
        "lng": 25.1342,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαραλυκή_Αντιπάρου (S. Aegean)",
        "lat": 37.03611,
        "lng": 25.0829,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Πάρου (S. Aegean)",
        "lat": 37.03177,
        "lng": 25.09769,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Πάρου (S. Aegean)",
        "lat": 36.99653,
        "lng": 25.13634,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φάραγγας_Πάρου (S. Aegean)",
        "lat": 36.98623,
        "lng": 25.15578,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δρυός_Πάρου (S. Aegean)",
        "lat": 37.00226,
        "lng": 25.22749,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μάρπησσα_Πάρου (S. Aegean)",
        "lat": 37.01039,
        "lng": 25.24173,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσερδάκια_Πάρου (S. Aegean)",
        "lat": 37.015,
        "lng": 25.2502,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Μάρπησσας_Πάρου (S. Aegean)",
        "lat": 37.02771,
        "lng": 25.25187,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λογαράς_Πάρου (S. Aegean)",
        "lat": 37.0332,
        "lng": 25.2556,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Λιβάδι_Πάρου (S. Aegean)",
        "lat": 37.03566,
        "lng": 25.2589,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σάντα_Μαρία_Πάρου (S. Aegean)",
        "lat": 37.13115,
        "lng": 25.27723,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολυμπήθρες_Πάρου (S. Aegean)",
        "lat": 37.1291,
        "lng": 25.2153,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μοναστήρι__(Αη_Γιάννης_Δέτης)_Πάρου (S. Aegean)",
        "lat": 37.14634,
        "lng": 25.22474,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρι_Θήρας (S. Aegean)",
        "lat": 36.3765,
        "lng": 25.4863,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (2 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Μονόλιθος_Θήρας (S. Aegean)",
        "lat": 36.4123,
        "lng": 25.48341,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμούδι_Θήρας (S. Aegean)",
        "lat": 36.4606,
        "lng": 25.37053,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλυχάδα_Θήρας (S. Aegean)",
        "lat": 36.33862,
        "lng": 25.432,
        "pollution": 0.23,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (4 BF),ΘΟΛΑ (ΕΛΑΦΡΩΣ ΣΤΑ ΡΗΧΑ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Περίσσα_1_Θήρας (S. Aegean)",
        "lat": 36.3391,
        "lng": 25.4538,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (2-3 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Περίσσα_2_Θήρας (S. Aegean)",
        "lat": 36.34974,
        "lng": 25.47004,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (2 BF),ΘΟΛΑ (ΛΙΓΟ ΣΤΑ ΡΗΧΑ),ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ ΣΤΑ ΡΗΧΑ)"
    },
    {
        "name": "Όρμος_Ίου_Ιητών (S. Aegean)",
        "lat": 36.72539,
        "lng": 25.27292,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ"
    },
    {
        "name": "Τζαμαρία_Ιητών (S. Aegean)",
        "lat": 36.72437,
        "lng": 25.26453,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ"
    },
    {
        "name": "Κουμπάρα_Ιητών (S. Aegean)",
        "lat": 36.72518,
        "lng": 25.25589,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Θεοδότη_Ιητών (S. Aegean)",
        "lat": 36.75388,
        "lng": 25.32804,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Ιητών (S. Aegean)",
        "lat": 36.73678,
        "lng": 25.365,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Φανάρι_Ιητών (S. Aegean)",
        "lat": 36.70389,
        "lng": 25.386,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάλαμος_Ιητών (S. Aegean)",
        "lat": 36.6937,
        "lng": 25.3805,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_Ανατολικά_Ιητών (S. Aegean)",
        "lat": 36.65768,
        "lng": 25.37262,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_2_Ιητών (S. Aegean)",
        "lat": 36.65912,
        "lng": 25.36922,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_1_Ιητών (S. Aegean)",
        "lat": 36.65774,
        "lng": 25.36511,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μυλοπότας_Ιητών (S. Aegean)",
        "lat": 36.71151,
        "lng": 25.29546,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ"
    },
    {
        "name": "Αλοπρόνοια_Σικίνου (S. Aegean)",
        "lat": 36.6762,
        "lng": 25.1436,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέρα_Γιαλός_Αστυπαλαίας (S. Aegean)",
        "lat": 36.54881,
        "lng": 26.35312,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_2_Αστυπαλαίας (S. Aegean)",
        "lat": 36.56079,
        "lng": 26.35451,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτεζάνα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5758,
        "lng": 26.3844,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοίνωντας_Αστυπαλαίας (S. Aegean)",
        "lat": 36.57651,
        "lng": 26.39142,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λειβάδι_–_Πλύστρες_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5425,
        "lng": 26.3431,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τζανάκι_–_Στεφανίδα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.53997,
        "lng": 26.34035,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Κωνσταντίνος_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5281,
        "lng": 26.3533,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξηρόκαμπος_Λέρου (S. Aegean)",
        "lat": 37.1086,
        "lng": 26.8694,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριθώνιο_Λέρου (S. Aegean)",
        "lat": 37.15674,
        "lng": 26.84251,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλίντα_Λέρου (S. Aegean)",
        "lat": 37.16249,
        "lng": 26.83595,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γούρνα_–_Δρυμώνας_Λέρου (S. Aegean)",
        "lat": 37.14715,
        "lng": 26.831,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλεφούτι_Λέρου (S. Aegean)",
        "lat": 37.18853,
        "lng": 26.81606,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Λέρου (S. Aegean)",
        "lat": 37.15705,
        "lng": 26.84933,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παντέλι_Λέρου (S. Aegean)",
        "lat": 37.1497,
        "lng": 26.8619,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βρωμόλιθος_Λέρου (S. Aegean)",
        "lat": 37.14571,
        "lng": 26.85997,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουλούκι_Λέρου (S. Aegean)",
        "lat": 37.12657,
        "lng": 26.84475,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Καρπάθου (S. Aegean)",
        "lat": 35.45388,
        "lng": 27.16655,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμωπή_Καρπάθου (S. Aegean)",
        "lat": 35.47262,
        "lng": 27.19413,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πηγάδια_Καρπάθου (S. Aegean)",
        "lat": 35.50978,
        "lng": 27.20644,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Απέλλα_Καρπάθου (S. Aegean)",
        "lat": 35.6025,
        "lng": 27.1594,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Διαφάνι_Καρπάθου (S. Aegean)",
        "lat": 35.75662,
        "lng": 27.21003,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Νικόλαος_Φοινίκι_Καρπάθου (S. Aegean)",
        "lat": 35.4918,
        "lng": 27.11712,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Εμπορειός_Κάσου (S. Aegean)",
        "lat": 35.41673,
        "lng": 26.93113,
        "pollution": 0.15,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ελιά_Μυκόνου (S. Aegean)",
        "lat": 37.4223,
        "lng": 25.3902,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαφάτη_Μυκόνου (S. Aegean)",
        "lat": 37.4418,
        "lng": 25.4223,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλό_Λιβάδι_Μυκόνου (S. Aegean)",
        "lat": 37.4339,
        "lng": 25.40708,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μυκόνου (S. Aegean)",
        "lat": 37.4691,
        "lng": 25.3182,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ορνός_Μυκόνου (S. Aegean)",
        "lat": 37.42248,
        "lng": 25.32337,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαρού_Μυκόνου (S. Aegean)",
        "lat": 37.4154,
        "lng": 25.3376,
        "pollution": 0.27,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_1_Μυκόνου (S. Aegean)",
        "lat": 37.41394,
        "lng": 25.34419,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_2_Μυκόνου (S. Aegean)",
        "lat": 37.4091,
        "lng": 25.3481,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράγκα_Μυκόνου (S. Aegean)",
        "lat": 37.40768,
        "lng": 25.34937,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαμοπόδι_Μυκόνου (S. Aegean)",
        "lat": 37.41,
        "lng": 25.35679,
        "pollution": 0.61,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλιντρί_Μυκόνου (S. Aegean)",
        "lat": 37.41466,
        "lng": 25.36904,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγράρι_Μυκόνου (S. Aegean)",
        "lat": 37.42074,
        "lng": 25.38326,
        "pollution": 0.24,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αστέρια_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4466,
        "lng": 24.9474,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (2-3 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Ερμούπολη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4424,
        "lng": 24.9461,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (3-4 BF),ΘΟΛΑ (ΛΟΓΩ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Δελφίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.45846,
        "lng": 24.89792,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.44623,
        "lng": 24.90012,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (2-3 BF),ΘΟΛΑ (ΛΟΓΩ ΜΙΚΡΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλισσάς_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.42169,
        "lng": 24.8776,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαχνό_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.393,
        "lng": 24.8842,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (2-3 BF),ΘΟΛΑ (ΛΟΓΩ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Μικρή_Κολυμπήθρα_Τήνου (S. Aegean)",
        "lat": 37.6309,
        "lng": 25.1452,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Καβαλουρκό_Τήνου (S. Aegean)",
        "lat": 37.65948,
        "lng": 25.06085,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Όρμος_Ιστερνιών_Τήνου (S. Aegean)",
        "lat": 37.61451,
        "lng": 25.0434,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ, ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΩΝ)"
    },
    {
        "name": "Όρμος_Γιαννάκη_Τήνου (S. Aegean)",
        "lat": 37.59538,
        "lng": 25.06749,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Καλύβια_Τήνου (S. Aegean)",
        "lat": 37.5915,
        "lng": 25.0734,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Πέτρος_Τήνου (S. Aegean)",
        "lat": 37.5877,
        "lng": 25.0841,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Ρωμανός_Τήνου (S. Aegean)",
        "lat": 37.57195,
        "lng": 25.1101,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Κιόνια_Τήνου (S. Aegean)",
        "lat": 37.5519,
        "lng": 25.14,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Σταυρός_Τήνου (S. Aegean)",
        "lat": 37.54512,
        "lng": 25.14902,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΩΝ)"
    },
    {
        "name": "Καλάμια_Τήνου (S. Aegean)",
        "lat": 37.54058,
        "lng": 25.15439,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΩΝ)"
    },
    {
        "name": "Άγιος_Φωκάς_Τήνου (S. Aegean)",
        "lat": 37.5307,
        "lng": 25.1791,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Τήνου (S. Aegean)",
        "lat": 37.53147,
        "lng": 25.21032,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Άγιος_Γιάννης_Τήνου (S. Aegean)",
        "lat": 37.53382,
        "lng": 25.21932,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ)"
    },
    {
        "name": "Καραβοστάσι_Φολεγάνδρου (S. Aegean)",
        "lat": 36.6154,
        "lng": 24.9482,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγκάλη_Φολεγάνδρου (S. Aegean)",
        "lat": 36.63085,
        "lng": 24.89396,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Κύθνου (S. Aegean)",
        "lat": 37.46162,
        "lng": 24.43371,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλη_Ποτάμια_Κύθνου (S. Aegean)",
        "lat": 37.4597,
        "lng": 24.42909,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοινάρι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44502,
        "lng": 24.4267,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44159,
        "lng": 24.4258,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόκριση_Κύθνου (S. Aegean)",
        "lat": 37.4141,
        "lng": 24.37898,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κανάλα_Κύθνου (S. Aegean)",
        "lat": 37.34634,
        "lng": 24.43193,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΑΡΚΕΤΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Μέριχας_Κύθνου (S. Aegean)",
        "lat": 37.38857,
        "lng": 24.39688,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εννιάς_Κιμώλου (S. Aegean)",
        "lat": 36.77711,
        "lng": 24.56718,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Κιμώλου (S. Aegean)",
        "lat": 36.77735,
        "lng": 24.55759,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπονάτσα_Κιμώλου (S. Aegean)",
        "lat": 36.77588,
        "lng": 24.55013,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαμίτσι_Κιμώλου (S. Aegean)",
        "lat": 36.77429,
        "lng": 24.54621,
        "pollution": 0.39,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δέκας_Κιμώλου (S. Aegean)",
        "lat": 36.7851,
        "lng": 24.5312,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Κιμώλου (S. Aegean)",
        "lat": 36.78584,
        "lng": 24.57815,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γούπα_Κιμώλου (S. Aegean)",
        "lat": 36.79008,
        "lng": 24.58181,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλήμα_Κιμώλου (S. Aegean)",
        "lat": 36.79943,
        "lng": 24.5899,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πράσσα_Κιμώλου (S. Aegean)",
        "lat": 36.8245,
        "lng": 24.6003,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλοταρίτισσα_Αμοργού (S. Aegean)",
        "lat": 36.79318,
        "lng": 25.74338,
        "pollution": 0.23,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτέζη_Αμοργού (S. Aegean)",
        "lat": 36.83604,
        "lng": 25.85338,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάτω_Ακρωτήρι_Αμοργού (S. Aegean)",
        "lat": 36.82658,
        "lng": 25.85745,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξυλοκερατιδίο_Αμοργού (S. Aegean)",
        "lat": 36.82948,
        "lng": 25.86592,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Παύλος_Αμοργού (S. Aegean)",
        "lat": 36.87892,
        "lng": 25.93107,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Αιγιάλης_Αμοργού (S. Aegean)",
        "lat": 36.90456,
        "lng": 25.97747,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Ρόδου (S. Aegean)",
        "lat": 36.40443,
        "lng": 28.2284,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_–_Καβουράκια_Ρόδου (S. Aegean)",
        "lat": 36.39834,
        "lng": 28.23213,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πρασονήσι_Ρόδου (S. Aegean)",
        "lat": 35.88875,
        "lng": 27.7762,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλημμύρι_Ρόδου (S. Aegean)",
        "lat": 35.92136,
        "lng": 27.84504,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιά_Ρόδου (S. Aegean)",
        "lat": 35.9575,
        "lng": 27.8839,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γεννάδι_Ρόδου (S. Aegean)",
        "lat": 36.0194,
        "lng": 27.9294,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κιοτάρι_Ρόδου (S. Aegean)",
        "lat": 36.0428,
        "lng": 27.9492,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_2_Ρόδου (S. Aegean)",
        "lat": 36.053,
        "lng": 27.9745,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_1_Ρόδου (S. Aegean)",
        "lat": 36.0494,
        "lng": 27.9694,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_3_Ρόδου (S. Aegean)",
        "lat": 36.06274,
        "lng": 27.99257,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γλύστρα_Ρόδου (S. Aegean)",
        "lat": 36.06581,
        "lng": 27.99549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_Ρόδου (S. Aegean)",
        "lat": 36.07588,
        "lng": 28.01868,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πεύκοι_Ρόδου (S. Aegean)",
        "lat": 36.07064,
        "lng": 28.05183,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρός_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.08593,
        "lng": 28.0882,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Βλήχα_Ρόδου (S. Aegean)",
        "lat": 36.1078,
        "lng": 28.06829,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Καλάθου_–_Θολάρι_Ρόδου (S. Aegean)",
        "lat": 36.12678,
        "lng": 28.07079,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χαράκι_Ρόδου (S. Aegean)",
        "lat": 36.1664,
        "lng": 28.0944,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Αγία_Αγάθη_Ρόδου (S. Aegean)",
        "lat": 36.1756,
        "lng": 28.0986,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΑΛΓΗ ΚΑΙ ΦΥΚΙΑ)"
    },
    {
        "name": "Στεγνά_Ρόδου (S. Aegean)",
        "lat": 36.20531,
        "lng": 28.13992,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλος_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.0956,
        "lng": 28.0858,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσαμπίκα_Ρόδου (S. Aegean)",
        "lat": 36.229,
        "lng": 28.1491,
        "pollution": 0.21,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αζόλιμνος_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4105,
        "lng": 24.96419,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Φάμπρικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39214,
        "lng": 24.95303,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάρη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38977,
        "lng": 24.94531,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάρη_–_Αχλάδι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38803,
        "lng": 24.94102,
        "pollution": 0.24,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέγας_Γιαλός_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3787,
        "lng": 24.90943,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγκαθωπές_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3852,
        "lng": 24.881,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (ΕΛΑΦΡΙΑ ΑΥΡΑ),ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Κόμητο_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.37692,
        "lng": 24.88273,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (ΥΠΑΡΞΗ ΑΥΡΑΣ 2-3 BF),ΘΟΛΑ (ΛΟΓΩ ΚΥΜΑΤΙΣΜΟΥ ΥΠΑΡΧΕΙ ΠΑΡΟΥΣΙΑ ΑΜΜΟΥ)"
    },
    {
        "name": "Βάγια_Πάτμου (S. Aegean)",
        "lat": 37.34983,
        "lng": 26.57357,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάμπος_Πάτμου (S. Aegean)",
        "lat": 37.35069,
        "lng": 26.56664,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγριολίβαδο_Πάτμου (S. Aegean)",
        "lat": 37.3417,
        "lng": 26.55568,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μελόι_Πάτμου (S. Aegean)",
        "lat": 37.3306,
        "lng": 26.5547,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σκάλα_Πάτμου (S. Aegean)",
        "lat": 37.3258,
        "lng": 26.5433,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γροίκος_Πάτμου (S. Aegean)",
        "lat": 37.30267,
        "lng": 26.56095,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέτρα_Πάτμου (S. Aegean)",
        "lat": 37.2944,
        "lng": 26.5606,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Πάτμου (S. Aegean)",
        "lat": 37.27942,
        "lng": 26.54536,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Μαράθι_Πάτμου (S. Aegean)",
        "lat": 37.36722,
        "lng": 26.72549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιές_Νισύρου (S. Aegean)",
        "lat": 36.6006,
        "lng": 27.2019,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παχιά_Άμμος_Νισύρου (S. Aegean)",
        "lat": 36.59035,
        "lng": 27.20795,
        "pollution": 0.29,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πάλοι_Νισύρου (S. Aegean)",
        "lat": 36.61835,
        "lng": 27.17334,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ"
    },
    {
        "name": "Χοχλάκι_Νισύρου (S. Aegean)",
        "lat": 36.60921,
        "lng": 27.12986,
        "pollution": 0.43,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βίντζι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.10799,
        "lng": 25.37404,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0987,
        "lng": 25.375,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόλλων_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.17986,
        "lng": 25.55234,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μουτσούνα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07792,
        "lng": 25.58692,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Προκόπιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07386,
        "lng": 25.35087,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.06829,
        "lng": 25.35549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02739,
        "lng": 25.37009,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Λιόφαγος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02164,
        "lng": 25.3718,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγιάσσος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.96564,
        "lng": 25.42549,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΣΤΟ ΝΕΡΟ)"
    },
    {
        "name": "Κέδρος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09767,
        "lng": 25.8035,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σταυρός_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09988,
        "lng": 25.79601,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσιγούρη_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86502,
        "lng": 25.51659,
        "pollution": 0.55,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΣΤΟ ΝΕΡΟ)"
    },
    {
        "name": "Πίσω_Άμμος_Μερσίνι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.8726,
        "lng": 25.51016,
        "pollution": 0.67,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΣΤΟ ΝΕΡΟ)"
    },
    {
        "name": "Άγιος_Γεώργιος_Ηρακλειάς_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86214,
        "lng": 25.46931,
        "pollution": 0.26,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόρι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.945,
        "lng": 25.6207,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατιά_Πούντα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93634,
        "lng": 25.61986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φανό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9359,
        "lng": 25.61615,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93155,
        "lng": 25.60261,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λουτρό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9315,
        "lng": 25.5963,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Καλλιθέα_Ρόδου (S. Aegean)",
        "lat": 36.3785,
        "lng": 28.23811,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κόκκινα_–_Γούρνες_Ρόδου (S. Aegean)",
        "lat": 36.37657,
        "lng": 28.23749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαύρος_Κάβος_–_Αγκάλι_Ρόδου (S. Aegean)",
        "lat": 36.37392,
        "lng": 28.23228,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμούδες_Ρόδου (S. Aegean)",
        "lat": 36.36851,
        "lng": 28.22299,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_2_Ρόδου (S. Aegean)",
        "lat": 36.3639,
        "lng": 28.2192,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_3_Ρόδου (S. Aegean)",
        "lat": 36.35906,
        "lng": 28.21441,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_1_Ρόδου (S. Aegean)",
        "lat": 36.34439,
        "lng": 28.20541,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καθαρά_Φαληρακίου_Ρόδου (S. Aegean)",
        "lat": 36.33361,
        "lng": 28.20818,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαντώματα_Ρόδου (S. Aegean)",
        "lat": 36.3297,
        "lng": 28.2114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άντονι_Κουίν_Ρόδου (S. Aegean)",
        "lat": 36.3217,
        "lng": 28.2092,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαδικό_Ρόδου (S. Aegean)",
        "lat": 36.32024,
        "lng": 28.20553,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τραουνού_Ρόδου (S. Aegean)",
        "lat": 36.31,
        "lng": 28.1942,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βίγλα_Ρόδου (S. Aegean)",
        "lat": 36.3064,
        "lng": 28.1908,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σορώνη_Ρόδου (S. Aegean)",
        "lat": 36.37145,
        "lng": 27.99917,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΕΛΑΧΙΣΤΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Λιμάνι_Νημπορειού_Σύμης (S. Aegean)",
        "lat": 36.62147,
        "lng": 27.82086,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Ν.Ο.Σ._Σύμης (S. Aegean)",
        "lat": 36.61853,
        "lng": 27.83829,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νότια_Ακτή_Πέδι_Σύμης (S. Aegean)",
        "lat": 36.61322,
        "lng": 27.85668,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Σύμης (S. Aegean)",
        "lat": 36.6235,
        "lng": 27.87029,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέδι_Άγιος_Νικόλαος_Σύμης (S. Aegean)",
        "lat": 36.61479,
        "lng": 27.86873,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Σύμης (S. Aegean)",
        "lat": 36.59816,
        "lng": 27.87114,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νανού_Σύμης (S. Aegean)",
        "lat": 36.58244,
        "lng": 27.85952,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαραθούντα_Σύμης (S. Aegean)",
        "lat": 36.56613,
        "lng": 27.86227,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλεισίδι_Ανάφης (S. Aegean)",
        "lat": 36.34455,
        "lng": 25.77716,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρούκουνας_Ανάφης (S. Aegean)",
        "lat": 36.3472,
        "lng": 25.79607,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρίβα_Θηρασιάς_Θήρας (S. Aegean)",
        "lat": 36.4539,
        "lng": 25.3436,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Αργινώντα_Καλυμνίων (S. Aegean)",
        "lat": 37.0151,
        "lng": 26.9676,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Εμπορειός_Καλυμνίων (S. Aegean)",
        "lat": 37.04605,
        "lng": 26.92937,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Θέρμα_Καλυμνίων (S. Aegean)",
        "lat": 36.93882,
        "lng": 26.98734,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καντούνι_Καλυμνίων (S. Aegean)",
        "lat": 36.97013,
        "lng": 26.93423,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Μασούρι_Μυρτιών_Καλυμνίων (S. Aegean)",
        "lat": 36.9975,
        "lng": 26.93518,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Μυρτιές_Καλυμνίων (S. Aegean)",
        "lat": 36.98971,
        "lng": 26.93102,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Νήσος_Τέλενδος_Καλυμνίων (S. Aegean)",
        "lat": 36.9997,
        "lng": 26.92306,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Νήσος_Ψέριμος_Καλυμνίων (S. Aegean)",
        "lat": 36.93278,
        "lng": 27.13332,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιεντού_Λειψών (S. Aegean)",
        "lat": 37.29757,
        "lng": 26.76388,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακταίον_Κω (S. Aegean)",
        "lat": 36.88789,
        "lng": 27.30578,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Φωκάς_Κω (S. Aegean)",
        "lat": 36.8589,
        "lng": 27.3542,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πευκοκεφαλή_1_Κω (S. Aegean)",
        "lat": 36.8742,
        "lng": 27.3517,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πευκοκεφαλή_2_Κω (S. Aegean)",
        "lat": 36.8772,
        "lng": 27.3494,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαλίδι_Κω (S. Aegean)",
        "lat": 36.88622,
        "lng": 27.33062,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΣΕ ΟΡΙΣΜΕΝΟ ΜΕΡΟΣ ΤΗΣ ΑΚΤΗΣ ΞΕΡΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Αναβόλια_Κω (S. Aegean)",
        "lat": 36.8867,
        "lng": 27.3081,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΞΕΡΑ ΦΥΚΙΑ ΕΞΩ ΣΤΗΝ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Κρητικά_2_Κω (S. Aegean)",
        "lat": 36.9019,
        "lng": 27.2856,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κρητικά_1_Κω (S. Aegean)",
        "lat": 36.9108,
        "lng": 27.2828,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_2_Κω (S. Aegean)",
        "lat": 36.8903,
        "lng": 27.1831,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_1_Κω (S. Aegean)",
        "lat": 36.8806,
        "lng": 27.1453,
        "pollution": 0.64,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΞΕΡΑ ΦΥΚΙΑ ΣΤΗΝ ΑΜΜΟ)"
    },
    {
        "name": "Τρούλλος_Κω (S. Aegean)",
        "lat": 36.8606,
        "lng": 27.1114,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ ΕΞΩ ΣΤΗΝ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Μαστιχάρι_Κω (S. Aegean)",
        "lat": 36.8489,
        "lng": 27.07397,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ ΦΥΚΙΑ ΣΕ ΟΛΗ ΤΗΝ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Σκέθριο_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.73497,
        "lng": 26.97198,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράδεισος_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.76083,
        "lng": 27.00829,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άκρο_Χελώνας_Κω (S. Aegean)",
        "lat": 36.7567,
        "lng": 27.1008,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γουρνιάτης_Κω (S. Aegean)",
        "lat": 36.75784,
        "lng": 27.11132,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καρδάμαινα_Κω (S. Aegean)",
        "lat": 36.77991,
        "lng": 27.14237,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βουνό_Κω (S. Aegean)",
        "lat": 36.8114,
        "lng": 27.1806,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Ρω_Μεγίστης (S. Aegean)",
        "lat": 36.1531,
        "lng": 29.5053,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μανδράκι_Μεγίστης (S. Aegean)",
        "lat": 36.14752,
        "lng": 29.59891,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Μεγίστης (S. Aegean)",
        "lat": 36.15888,
        "lng": 29.59582,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μεγίστης (S. Aegean)",
        "lat": 36.165,
        "lng": 29.5983,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_Ρόδου (S. Aegean)",
        "lat": 36.29156,
        "lng": 28.18095,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_–_Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.25659,
        "lng": 28.16776,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.2489,
        "lng": 28.1669,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Θεολόγος_Ρόδου (S. Aegean)",
        "lat": 36.38741,
        "lng": 28.03425,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Βάγιες_Ρόδου (S. Aegean)",
        "lat": 36.4092,
        "lng": 28.0886,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Κρεμαστή_Ρόδου (S. Aegean)",
        "lat": 36.4186,
        "lng": 28.1167,
        "pollution": 0.26,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_1_Ρόδου (S. Aegean)",
        "lat": 36.4225,
        "lng": 28.1461,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_2_Ρόδου (S. Aegean)",
        "lat": 36.4194,
        "lng": 28.1767,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Ιξιά_1_Ρόδου (S. Aegean)",
        "lat": 36.42269,
        "lng": 28.19053,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ιξιά_2_Ρόδου (S. Aegean)",
        "lat": 36.425,
        "lng": 28.1944,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρητικά_Ρόδου (S. Aegean)",
        "lat": 36.4317,
        "lng": 28.2008,
        "pollution": 0.37,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ενυδρείου_1_Ρόδου (S. Aegean)",
        "lat": 36.44989,
        "lng": 28.21474,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Ενυδρείου_2_Ρόδου (S. Aegean)",
        "lat": 36.456,
        "lng": 28.21906,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ενυδρείου_3_Ρόδου (S. Aegean)",
        "lat": 36.45342,
        "lng": 28.2248,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ζέφυρος_Ρόδου (S. Aegean)",
        "lat": 36.42885,
        "lng": 28.23475,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Έριστος_Τήλου (S. Aegean)",
        "lat": 36.43273,
        "lng": 27.3501,
        "pollution": 0.46,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Τήλου (S. Aegean)",
        "lat": 36.4122,
        "lng": 27.3897,
        "pollution": 0.29,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόνταμος_Χάλκης (S. Aegean)",
        "lat": 36.22225,
        "lng": 27.60498,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ (ΛΙΓΟ ΘΟΛΑ ΛΟΓΩ ΚΥΜΑΤΟΣ)"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.25,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φελλός_Άνδρου (S. Aegean)",
        "lat": 37.89603,
        "lng": 24.71101,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Πέτρος_Άνδρου (S. Aegean)",
        "lat": 37.8782,
        "lng": 24.7536,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χρυσή_Άμμος_Άνδρου (S. Aegean)",
        "lat": 37.8755,
        "lng": 24.7584,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπατσί_Άνδρου (S. Aegean)",
        "lat": 37.8584,
        "lng": 24.785,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δελαβόγια_Άνδρου (S. Aegean)",
        "lat": 37.848,
        "lng": 24.7905,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόρθι_Άνδρου (S. Aegean)",
        "lat": 37.7692,
        "lng": 24.9537,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Παραπόρτι_Άνδρου (S. Aegean)",
        "lat": 37.83637,
        "lng": 24.94176,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νειμπορειό_Άνδρου (S. Aegean)",
        "lat": 37.8422,
        "lng": 24.935,
        "pollution": 0.22,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σπαθί_Κέας (S. Aegean)",
        "lat": 37.6466,
        "lng": 24.4017,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Οτζιάς_Κέας (S. Aegean)",
        "lat": 37.67483,
        "lng": 24.35047,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γιαλισκάρι_Κέας (S. Aegean)",
        "lat": 37.66249,
        "lng": 24.32136,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδι_Κέας (S. Aegean)",
        "lat": 37.65815,
        "lng": 24.31457,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ποίσσες_Κέας (S. Aegean)",
        "lat": 37.59981,
        "lng": 24.2766,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Κούνδουρου_Κέας (S. Aegean)",
        "lat": 37.5807,
        "lng": 24.2787,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Κυριακή_Μήλου (S. Aegean)",
        "lat": 36.66992,
        "lng": 24.49687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Παλαιοχώρι_Μήλου (S. Aegean)",
        "lat": 36.67479,
        "lng": 24.51858,
        "pollution": 0.27,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Προβατάς_Μήλου (S. Aegean)",
        "lat": 36.66954,
        "lng": 24.44759,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Χιβαδολίμνη_Μήλου (S. Aegean)",
        "lat": 36.6892,
        "lng": 24.4456,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Παπικίνου_Μήλου (S. Aegean)",
        "lat": 36.72133,
        "lng": 24.45856,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΓΑΛΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Λαγκάδα_Μήλου (S. Aegean)",
        "lat": 36.72481,
        "lng": 24.44164,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΙΚΡΗ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Πλαθένια_Μήλου (S. Aegean)",
        "lat": 36.7543,
        "lng": 24.4127,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ)"
    },
    {
        "name": "Πολλώνια_Μήλου (S. Aegean)",
        "lat": 36.7672,
        "lng": 24.5266,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γάνεμα_Σερίφου (S. Aegean)",
        "lat": 37.13712,
        "lng": 24.46259,
        "pollution": 0.15,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουταλάς_Σερίφου (S. Aegean)",
        "lat": 37.1377,
        "lng": 24.4559,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέγα_Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14063,
        "lng": 24.43133,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αβέσαλος_Σερίφου (S. Aegean)",
        "lat": 37.16192,
        "lng": 24.43633,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ)"
    },
    {
        "name": "Συκαμιά_Σερίφου (S. Aegean)",
        "lat": 37.19652,
        "lng": 24.47432,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΕΛΑΧΙΣΤΑ)"
    },
    {
        "name": "Πλατύς_Γιαλός_Σερίφου (S. Aegean)",
        "lat": 37.20371,
        "lng": 24.51253,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Σερίφου (S. Aegean)",
        "lat": 37.16115,
        "lng": 24.52299,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΕΛΑΧΙΣΤΑ)"
    },
    {
        "name": "Άγιος_Σώστης_Σερίφου (S. Aegean)",
        "lat": 37.15566,
        "lng": 24.53234,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδι_Σερίφου (S. Aegean)",
        "lat": 37.14655,
        "lng": 24.51806,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβαδάκια_Σερίφου (S. Aegean)",
        "lat": 37.13938,
        "lng": 24.51525,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_Σίφνου (S. Aegean)",
        "lat": 36.93099,
        "lng": 24.72862,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Χρυσοπηγή_Σίφνου (S. Aegean)",
        "lat": 36.9392,
        "lng": 24.7451,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Βαθύ_Σίφνου (S. Aegean)",
        "lat": 36.93286,
        "lng": 24.68796,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Καμάρες_Σίφνου (S. Aegean)",
        "lat": 36.9899,
        "lng": 24.67757,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χερσόνησος_Σίφνου (S. Aegean)",
        "lat": 37.0341,
        "lng": 24.65101,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κριός_Πάρου (S. Aegean)",
        "lat": 37.09671,
        "lng": 25.14178,
        "pollution": 0.14,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Πάρου (S. Aegean)",
        "lat": 37.09393,
        "lng": 25.15473,
        "pollution": 0.29,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παροικιά_Πάρου (S. Aegean)",
        "lat": 37.08214,
        "lng": 25.14548,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Παράσπορος_Πάρου (S. Aegean)",
        "lat": 37.0756,
        "lng": 25.1342,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ψαραλυκή_Αντιπάρου (S. Aegean)",
        "lat": 37.03611,
        "lng": 25.0829,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Πάρου (S. Aegean)",
        "lat": 37.03177,
        "lng": 25.09769,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Αλυκή_Πάρου (S. Aegean)",
        "lat": 36.99653,
        "lng": 25.13634,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φάραγγας_Πάρου (S. Aegean)",
        "lat": 36.98623,
        "lng": 25.15578,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δρυός_Πάρου (S. Aegean)",
        "lat": 37.00226,
        "lng": 25.22749,
        "pollution": 0.2,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μάρπησσα_Πάρου (S. Aegean)",
        "lat": 37.01039,
        "lng": 25.24173,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσερδάκια_Πάρου (S. Aegean)",
        "lat": 37.015,
        "lng": 25.2502,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πούντα_Μάρπησσας_Πάρου (S. Aegean)",
        "lat": 37.02771,
        "lng": 25.25187,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λογαράς_Πάρου (S. Aegean)",
        "lat": 37.0332,
        "lng": 25.2556,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Λιβάδι_Πάρου (S. Aegean)",
        "lat": 37.03566,
        "lng": 25.2589,
        "pollution": 0.24,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σάντα_Μαρία_Πάρου (S. Aegean)",
        "lat": 37.13115,
        "lng": 25.27723,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κολυμπήθρες_Πάρου (S. Aegean)",
        "lat": 37.1291,
        "lng": 25.2153,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μοναστήρι__(Αη_Γιάννης_Δέτης)_Πάρου (S. Aegean)",
        "lat": 37.14634,
        "lng": 25.22474,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καμάρι_Θήρας (S. Aegean)",
        "lat": 36.3765,
        "lng": 25.4863,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (4 BF),ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΑΡΚΕΤΑ ΦΥΚΙΑ ΣΤΗΝ ΑΚΤΗ)"
    },
    {
        "name": "Μονόλιθος_Θήρας (S. Aegean)",
        "lat": 36.4123,
        "lng": 25.48341,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (4-5 BF),ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Αμμούδι_Θήρας (S. Aegean)",
        "lat": 36.4606,
        "lng": 25.37053,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (4-5 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Περίσσα_2_Θήρας (S. Aegean)",
        "lat": 36.34974,
        "lng": 25.47004,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (4 BF),ΘΟΛΑ (ΕΛΑΧΙΣΤΑ ΘΟΛΑ)"
    },
    {
        "name": "Περίσσα_1_Θήρας (S. Aegean)",
        "lat": 36.3391,
        "lng": 25.4538,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (4-5 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλυχάδα_Θήρας (S. Aegean)",
        "lat": 36.33862,
        "lng": 25.432,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Όρμος_Ίου_Ιητών (S. Aegean)",
        "lat": 36.72539,
        "lng": 25.27292,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τζαμαρία_Ιητών (S. Aegean)",
        "lat": 36.72437,
        "lng": 25.26453,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κουμπάρα_Ιητών (S. Aegean)",
        "lat": 36.72518,
        "lng": 25.25589,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Θεοδότη_Ιητών (S. Aegean)",
        "lat": 36.75388,
        "lng": 25.32804,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Ιητών (S. Aegean)",
        "lat": 36.73678,
        "lng": 25.365,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Φανάρι_Ιητών (S. Aegean)",
        "lat": 36.70389,
        "lng": 25.386,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάλαμος_Ιητών (S. Aegean)",
        "lat": 36.6937,
        "lng": 25.3805,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_Ανατολικά_Ιητών (S. Aegean)",
        "lat": 36.65768,
        "lng": 25.37262,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_2_Ιητών (S. Aegean)",
        "lat": 36.65912,
        "lng": 25.36922,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαγγανάρι_1_Ιητών (S. Aegean)",
        "lat": 36.65774,
        "lng": 25.36511,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μυλοπότας_Ιητών (S. Aegean)",
        "lat": 36.71151,
        "lng": 25.29546,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλοπρόνοια_Σικίνου (S. Aegean)",
        "lat": 36.6762,
        "lng": 25.1436,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τζανάκι_–_Στεφανίδα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.53997,
        "lng": 26.34035,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Κωνσταντίνος_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5281,
        "lng": 26.3533,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λειβάδι_–_Πλύστρες_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5425,
        "lng": 26.3431,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέρα_Γιαλός_Αστυπαλαίας (S. Aegean)",
        "lat": 36.54881,
        "lng": 26.35312,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_2_Αστυπαλαίας (S. Aegean)",
        "lat": 36.56079,
        "lng": 26.35451,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτεζάνα_Αστυπαλαίας (S. Aegean)",
        "lat": 36.5758,
        "lng": 26.3844,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοίνωντας_Αστυπαλαίας (S. Aegean)",
        "lat": 36.57651,
        "lng": 26.39142,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Μαρίνα_Λέρου (S. Aegean)",
        "lat": 37.15705,
        "lng": 26.84933,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλίντα_Λέρου (S. Aegean)",
        "lat": 37.16249,
        "lng": 26.83595,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Βρωμόλιθος_Λέρου (S. Aegean)",
        "lat": 37.14571,
        "lng": 26.85997,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γούρνα_–_Δρυμώνας_Λέρου (S. Aegean)",
        "lat": 37.14715,
        "lng": 26.831,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κουλούκι_Λέρου (S. Aegean)",
        "lat": 37.12657,
        "lng": 26.84475,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κριθώνιο_Λέρου (S. Aegean)",
        "lat": 37.15674,
        "lng": 26.84251,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ξηρόκαμπος_Λέρου (S. Aegean)",
        "lat": 37.1086,
        "lng": 26.8694,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παντέλι_Λέρου (S. Aegean)",
        "lat": 37.1497,
        "lng": 26.8619,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλεφούτι_Λέρου (S. Aegean)",
        "lat": 37.18853,
        "lng": 26.81606,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Άμμος_Καρπάθου (S. Aegean)",
        "lat": 35.45388,
        "lng": 27.16655,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Άγιος_Νικόλαος_Φοινίκι_Καρπάθου (S. Aegean)",
        "lat": 35.4918,
        "lng": 27.11712,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Αμμωπή_Καρπάθου (S. Aegean)",
        "lat": 35.47262,
        "lng": 27.19413,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πηγάδια_Καρπάθου (S. Aegean)",
        "lat": 35.50978,
        "lng": 27.20644,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Απέλλα_Καρπάθου (S. Aegean)",
        "lat": 35.6025,
        "lng": 27.1594,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Διαφάνι_Καρπάθου (S. Aegean)",
        "lat": 35.75662,
        "lng": 27.21003,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εμπορειός_Κάσου (S. Aegean)",
        "lat": 35.41673,
        "lng": 26.93113,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ορνός_Μυκόνου (S. Aegean)",
        "lat": 37.42248,
        "lng": 25.32337,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαρού_Μυκόνου (S. Aegean)",
        "lat": 37.4154,
        "lng": 25.3376,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_1_Μυκόνου (S. Aegean)",
        "lat": 37.41394,
        "lng": 25.34419,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μυκόνου (S. Aegean)",
        "lat": 37.4691,
        "lng": 25.3182,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ελιά_Μυκόνου (S. Aegean)",
        "lat": 37.4223,
        "lng": 25.3902,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλό_Λιβάδι_Μυκόνου (S. Aegean)",
        "lat": 37.4339,
        "lng": 25.40708,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαφάτη_Μυκόνου (S. Aegean)",
        "lat": 37.4418,
        "lng": 25.4223,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγράρι_Μυκόνου (S. Aegean)",
        "lat": 37.42074,
        "lng": 25.38326,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλιντρί_Μυκόνου (S. Aegean)",
        "lat": 37.41466,
        "lng": 25.36904,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλαμοπόδι_Μυκόνου (S. Aegean)",
        "lat": 37.41,
        "lng": 25.35679,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατύς_Γιαλός_2_Μυκόνου (S. Aegean)",
        "lat": 37.4091,
        "lng": 25.3481,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράγκα_Μυκόνου (S. Aegean)",
        "lat": 37.40768,
        "lng": 25.34937,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ερμούπολη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4424,
        "lng": 24.9461,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (7-8 BF),ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Αστέρια_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4466,
        "lng": 24.9474,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-8 BF),ΘΟΛΑ (ΛΟΓΩ ΠΟΛΎ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Δελφίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.45846,
        "lng": 24.89792,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (7-8 BF),ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Κίνι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.44623,
        "lng": 24.90012,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (7-8 BF),ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Γαλισσάς_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.42169,
        "lng": 24.8776,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-8 BF),ΘΟΛΑ (ΛΟΓΩ ΠΟΛΥ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (2-3 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψαχνό_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.393,
        "lng": 24.8842,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (2-3 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γιάννης_Τήνου (S. Aegean)",
        "lat": 37.53382,
        "lng": 25.21932,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Άγιος_Σώστης_Τήνου (S. Aegean)",
        "lat": 37.53147,
        "lng": 25.21032,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Άγιος_Φωκάς_Τήνου (S. Aegean)",
        "lat": 37.5307,
        "lng": 25.1791,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Καλάμια_Τήνου (S. Aegean)",
        "lat": 37.54058,
        "lng": 25.15439,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Σταυρός_Τήνου (S. Aegean)",
        "lat": 37.54512,
        "lng": 25.14902,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΕΛΑΙΑ)"
    },
    {
        "name": "Κιόνια_Τήνου (S. Aegean)",
        "lat": 37.5519,
        "lng": 25.14,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Άγιος_Ρωμανός_Τήνου (S. Aegean)",
        "lat": 37.57195,
        "lng": 25.1101,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Πέτρος_Τήνου (S. Aegean)",
        "lat": 37.5877,
        "lng": 25.0841,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλύβια_Τήνου (S. Aegean)",
        "lat": 37.5915,
        "lng": 25.0734,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Γιαννάκη_Τήνου (S. Aegean)",
        "lat": 37.59538,
        "lng": 25.06749,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ"
    },
    {
        "name": "Όρμος_Ιστερνιών_Τήνου (S. Aegean)",
        "lat": 37.61451,
        "lng": 25.0434,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ),ΠΑΡΟΥΣΙΑ ΕΛΑΙΩΝ Ή ΤΑΣΙΕΝΕΡΓΩΝ ΣΤΑ ΝΕΡΑ (ΛΙΓΑ ΕΛΑΙΑ)"
    },
    {
        "name": "Καβαλουρκό_Τήνου (S. Aegean)",
        "lat": 37.65948,
        "lng": 25.06085,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ)"
    },
    {
        "name": "Μικρή_Κολυμπήθρα_Τήνου (S. Aegean)",
        "lat": 37.6309,
        "lng": 25.1452,
        "pollution": 0.58,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ)"
    },
    {
        "name": "Καραβοστάσι_Φολεγάνδρου (S. Aegean)",
        "lat": 36.6154,
        "lng": 24.9482,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγκάλη_Φολεγάνδρου (S. Aegean)",
        "lat": 36.63085,
        "lng": 24.89396,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Σώστης_Κύθνου (S. Aegean)",
        "lat": 37.46162,
        "lng": 24.43371,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλη_Ποτάμια_Κύθνου (S. Aegean)",
        "lat": 37.4597,
        "lng": 24.42909,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σχοινάρι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44502,
        "lng": 24.4267,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιμάνι_Λουτρών_Κύθνου (S. Aegean)",
        "lat": 37.44159,
        "lng": 24.4258,
        "pollution": 0.26,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόκριση_Κύθνου (S. Aegean)",
        "lat": 37.4141,
        "lng": 24.37898,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κανάλα_Κύθνου (S. Aegean)",
        "lat": 37.34634,
        "lng": 24.43193,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέριχας_Κύθνου (S. Aegean)",
        "lat": 37.38857,
        "lng": 24.39688,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Δέκας_Κιμώλου (S. Aegean)",
        "lat": 36.7851,
        "lng": 24.5312,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Καλαμίτσι_Κιμώλου (S. Aegean)",
        "lat": 36.77429,
        "lng": 24.54621,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μπονάτσα_Κιμώλου (S. Aegean)",
        "lat": 36.77588,
        "lng": 24.55013,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αλυκή_Κιμώλου (S. Aegean)",
        "lat": 36.77735,
        "lng": 24.55759,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εννιάς_Κιμώλου (S. Aegean)",
        "lat": 36.77711,
        "lng": 24.56718,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πράσσα_Κιμώλου (S. Aegean)",
        "lat": 36.8245,
        "lng": 24.6003,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλήμα_Κιμώλου (S. Aegean)",
        "lat": 36.79943,
        "lng": 24.5899,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γούπα_Κιμώλου (S. Aegean)",
        "lat": 36.79008,
        "lng": 24.58181,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψάθη_Κιμώλου (S. Aegean)",
        "lat": 36.78584,
        "lng": 24.57815,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ"
    },
    {
        "name": "Ξυλοκερατιδίο_Αμοργού (S. Aegean)",
        "lat": 36.82948,
        "lng": 25.86592,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάτω_Ακρωτήρι_Αμοργού (S. Aegean)",
        "lat": 36.82658,
        "lng": 25.85745,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαλτέζη_Αμοργού (S. Aegean)",
        "lat": 36.83604,
        "lng": 25.85338,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλοταρίτισσα_Αμοργού (S. Aegean)",
        "lat": 36.79318,
        "lng": 25.74338,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Παύλος_Αμοργού (S. Aegean)",
        "lat": 36.87892,
        "lng": 25.93107,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Όρμος_Αιγιάλης_Αμοργού (S. Aegean)",
        "lat": 36.90456,
        "lng": 25.97747,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πρασονήσι_Ρόδου (S. Aegean)",
        "lat": 35.88875,
        "lng": 27.7762,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλημμύρι_Ρόδου (S. Aegean)",
        "lat": 35.92136,
        "lng": 27.84504,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιά_Ρόδου (S. Aegean)",
        "lat": 35.9575,
        "lng": 27.8839,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γεννάδι_Ρόδου (S. Aegean)",
        "lat": 36.0194,
        "lng": 27.9294,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κιοτάρι_Ρόδου (S. Aegean)",
        "lat": 36.0428,
        "lng": 27.9492,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_1_Ρόδου (S. Aegean)",
        "lat": 36.0494,
        "lng": 27.9694,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γαλούνι_–_Κοκκινόγια_2_Ρόδου (S. Aegean)",
        "lat": 36.053,
        "lng": 27.9745,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_3_Ρόδου (S. Aegean)",
        "lat": 36.06274,
        "lng": 27.99257,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γλύστρα_Ρόδου (S. Aegean)",
        "lat": 36.06581,
        "lng": 27.99549,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λάρδος_Ρόδου (S. Aegean)",
        "lat": 36.07588,
        "lng": 28.01868,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πεύκοι_Ρόδου (S. Aegean)",
        "lat": 36.07064,
        "lng": 28.05183,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρός_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.08593,
        "lng": 28.0882,
        "pollution": 0.32,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μεγάλος_Γιαλός_Ρόδου (S. Aegean)",
        "lat": 36.0956,
        "lng": 28.0858,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βλήχα_Ρόδου (S. Aegean)",
        "lat": 36.1078,
        "lng": 28.06829,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Καλάθου_–_Θολάρι_Ρόδου (S. Aegean)",
        "lat": 36.12678,
        "lng": 28.07079,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Χαράκι_Ρόδου (S. Aegean)",
        "lat": 36.1664,
        "lng": 28.0944,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Αγάθη_Ρόδου (S. Aegean)",
        "lat": 36.1756,
        "lng": 28.0986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Στεγνά_Ρόδου (S. Aegean)",
        "lat": 36.20531,
        "lng": 28.13992,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσαμπίκα_Ρόδου (S. Aegean)",
        "lat": 36.229,
        "lng": 28.1491,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_–_Καβουράκια_Ρόδου (S. Aegean)",
        "lat": 36.39834,
        "lng": 28.23213,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρένη_Ρόδου (S. Aegean)",
        "lat": 36.40443,
        "lng": 28.2284,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αζόλιμνος_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.4105,
        "lng": 24.96419,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (7-8 BF),ΘΟΛΑ (ΛΟΓΩ ΠΟΛΎ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Φάμπρικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39214,
        "lng": 24.95303,
        "pollution": 0.87,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (7-8 BF),ΘΟΛΑ (ΛΟΓΩ ΥΨΗΛΟΥ ΚΥΜΑΤΙΣΜΟΥ)"
    },
    {
        "name": "Βάρη_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38977,
        "lng": 24.94531,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (7-8 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Βάρη_–_Αχλάδι_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.38803,
        "lng": 24.94102,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Μέγας_Γιαλός_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3787,
        "lng": 24.90943,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγκαθωπές_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.3852,
        "lng": 24.881,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΜΕΤΡΙΑ ΠΟΣΟΤΗΤΑ ΦΥΚΙΩΝ)"
    },
    {
        "name": "Κόμητο_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.37692,
        "lng": 24.88273,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (6-7 BF),ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγριολίβαδο_Πάτμου (S. Aegean)",
        "lat": 37.3417,
        "lng": 26.55568,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Βάγια_Πάτμου (S. Aegean)",
        "lat": 37.34983,
        "lng": 26.57357,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γροίκος_Πάτμου (S. Aegean)",
        "lat": 37.30267,
        "lng": 26.56095,
        "pollution": 0.1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κάμπος_Πάτμου (S. Aegean)",
        "lat": 37.35069,
        "lng": 26.56664,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μελόι_Πάτμου (S. Aegean)",
        "lat": 37.3306,
        "lng": 26.5547,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Νήσος_Μαράθι_Πάτμου (S. Aegean)",
        "lat": 37.36722,
        "lng": 26.72549,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέτρα_Πάτμου (S. Aegean)",
        "lat": 37.2944,
        "lng": 26.5606,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σκάλα_Πάτμου (S. Aegean)",
        "lat": 37.3258,
        "lng": 26.5433,
        "pollution": 0.17,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ψιλή_Άμμος_Πάτμου (S. Aegean)",
        "lat": 37.27942,
        "lng": 26.54536,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιές_Νισύρου (S. Aegean)",
        "lat": 36.6006,
        "lng": 27.2019,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Παχιά_Άμμος_Νισύρου (S. Aegean)",
        "lat": 36.59035,
        "lng": 27.20795,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ"
    },
    {
        "name": "Πάλοι_Νισύρου (S. Aegean)",
        "lat": 36.61835,
        "lng": 27.17334,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΑΠΌ ΔΙΕΡΧΟΜΕΝΟ ΠΛΟΙΟ,ΤΥΧΟΝ ΑΠΟΡΡΙΨΕΙΣ ΒΙΟΜΗΧΑΝΙΚΩΝ/ΒΙΟΤΕΧΝΙΚΩΝ ΑΠΟΒΛΗΤΩΝ Ή ΑΛΛΗΣ ΜΟΡΦΗΣ ΑΣΤΙΚΩΝ ΛΥΜΑΤΩΝ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ "
    },
    {
        "name": "Χοχλάκι_Νισύρου (S. Aegean)",
        "lat": 36.60921,
        "lng": 27.12986,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Απόλλων_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.17986,
        "lng": 25.55234,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μουτσούνα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07792,
        "lng": 25.58692,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βίντζι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.10799,
        "lng": 25.37404,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0987,
        "lng": 25.375,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Προκόπιος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.07386,
        "lng": 25.35087,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.06829,
        "lng": 25.35549,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02739,
        "lng": 25.37009,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μικρή_Βίγλα_Λιόφαγος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.02164,
        "lng": 25.3718,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγιάσσος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.96564,
        "lng": 25.42549,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κέδρος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09767,
        "lng": 25.8035,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σταυρός_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.09988,
        "lng": 25.79601,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τσιγούρη_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86502,
        "lng": 25.51659,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πίσω_Άμμος_Μερσίνι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.8726,
        "lng": 25.51016,
        "pollution": 0.68,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Ηρακλειάς_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.86214,
        "lng": 25.46931,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Πόρι_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.945,
        "lng": 25.6207,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλατιά_Πούντα_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93634,
        "lng": 25.61986,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φανό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9359,
        "lng": 25.61615,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άμμος_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.93155,
        "lng": 25.60261,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λουτρό_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 36.9315,
        "lng": 25.5963,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καλλιθέα_Ρόδου (S. Aegean)",
        "lat": 36.3785,
        "lng": 28.23811,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κόκκινα_–_Γούρνες_Ρόδου (S. Aegean)",
        "lat": 36.37657,
        "lng": 28.23749,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαύρος_Κάβος_–_Αγκάλι_Ρόδου (S. Aegean)",
        "lat": 36.37392,
        "lng": 28.23228,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αμμούδες_Ρόδου (S. Aegean)",
        "lat": 36.36851,
        "lng": 28.22299,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_2_Ρόδου (S. Aegean)",
        "lat": 36.3639,
        "lng": 28.2192,
        "pollution": 0.07,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_3_Ρόδου (S. Aegean)",
        "lat": 36.35906,
        "lng": 28.21441,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Φαληράκι_1_Ρόδου (S. Aegean)",
        "lat": 36.34439,
        "lng": 28.20541,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καθαρά_Φαληρακίου_Ρόδου (S. Aegean)",
        "lat": 36.33361,
        "lng": 28.20818,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαντώματα_Ρόδου (S. Aegean)",
        "lat": 36.3297,
        "lng": 28.2114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άντονι_Κουίν_Ρόδου (S. Aegean)",
        "lat": 36.3217,
        "lng": 28.2092,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαδικό_Ρόδου (S. Aegean)",
        "lat": 36.32024,
        "lng": 28.20553,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Τραουνού_Ρόδου (S. Aegean)",
        "lat": 36.31,
        "lng": 28.1942,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βίγλα_Ρόδου (S. Aegean)",
        "lat": 36.3064,
        "lng": 28.1908,
        "pollution": 0.45,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σορώνη_Ρόδου (S. Aegean)",
        "lat": 36.37145,
        "lng": 27.99917,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΠΡΑΣΙΝΗ ΑΠΟΧΡΩΣΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Λιμάνι_Νημπορειού_Σύμης (S. Aegean)",
        "lat": 36.62147,
        "lng": 27.82086,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακτή_Ν.Ο.Σ._Σύμης (S. Aegean)",
        "lat": 36.61853,
        "lng": 27.83829,
        "pollution": 0.4,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΘΟΛΑ"
    },
    {
        "name": "Αγία_Μαρίνα_Σύμης (S. Aegean)",
        "lat": 36.6235,
        "lng": 27.87029,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νανού_Σύμης (S. Aegean)",
        "lat": 36.58244,
        "lng": 27.85952,
        "pollution": 0.08,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Γεώργιος_Σύμης (S. Aegean)",
        "lat": 36.59816,
        "lng": 27.87114,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πέδι_Άγιος_Νικόλαος_Σύμης (S. Aegean)",
        "lat": 36.61479,
        "lng": 27.86873,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαραθούντα_Σύμης (S. Aegean)",
        "lat": 36.56613,
        "lng": 27.86227,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νότια_Ακτή_Πέδι_Σύμης (S. Aegean)",
        "lat": 36.61322,
        "lng": 27.85668,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρούκουνας_Ανάφης (S. Aegean)",
        "lat": 36.3472,
        "lng": 25.79607,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κλεισίδι_Ανάφης (S. Aegean)",
        "lat": 36.34455,
        "lng": 25.77716,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ρίβα_Θηρασιάς_Θήρας (S. Aegean)",
        "lat": 36.4539,
        "lng": 25.3436,
        "pollution": 0.09,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αργινώντα_Καλυμνίων (S. Aegean)",
        "lat": 37.0151,
        "lng": 26.9676,
        "pollution": 0.16,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Εμπορειός_Καλυμνίων (S. Aegean)",
        "lat": 37.04605,
        "lng": 26.92937,
        "pollution": 0.36,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Θέρμα_Καλυμνίων (S. Aegean)",
        "lat": 36.93882,
        "lng": 26.98734,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καντούνι_Καλυμνίων (S. Aegean)",
        "lat": 36.97013,
        "lng": 26.93423,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΟΛΛΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Μασούρι_Μυρτιών_Καλυμνίων (S. Aegean)",
        "lat": 36.9975,
        "lng": 26.93518,
        "pollution": 0.4,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Μυρτιές_Καλυμνίων (S. Aegean)",
        "lat": 36.98971,
        "lng": 26.93102,
        "pollution": 1,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΕΛΑΧΙΣΤΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Νήσος_Τέλενδος_Καλυμνίων (S. Aegean)",
        "lat": 36.9997,
        "lng": 26.92306,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ)"
    },
    {
        "name": "Νήσος_Ψέριμος_Καλυμνίων (S. Aegean)",
        "lat": 36.93278,
        "lng": 27.13332,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιεντού_Λειψών (S. Aegean)",
        "lat": 37.29757,
        "lng": 26.76388,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_2_Κω (S. Aegean)",
        "lat": 36.8903,
        "lng": 27.1831,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ ΣΤΗΝ ΑΚΤΗ)"
    },
    {
        "name": "Μαρμάρι_–_Τιγκάκι_1_Κω (S. Aegean)",
        "lat": 36.8806,
        "lng": 27.1453,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΦΥΚΙΑ ΣΤΗΝ ΑΚΤΗ)"
    },
    {
        "name": "Τρούλλος_Κω (S. Aegean)",
        "lat": 36.8606,
        "lng": 27.1114,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Μαστιχάρι_Κω (S. Aegean)",
        "lat": 36.8489,
        "lng": 27.07397,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΠΑΡΑ ΠΟΛΛΑ ΦΥΚΙΑ ΣΕ ΟΛΟ ΤΟ ΜΗΚΟΣ ΤΗΣ ΑΚΤΗΣ)"
    },
    {
        "name": "Κρητικά_1_Κω (S. Aegean)",
        "lat": 36.9108,
        "lng": 27.2828,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κρητικά_2_Κω (S. Aegean)",
        "lat": 36.9019,
        "lng": 27.2856,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ακταίον_Κω (S. Aegean)",
        "lat": 36.88789,
        "lng": 27.30578,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αναβόλια_Κω (S. Aegean)",
        "lat": 36.8867,
        "lng": 27.3081,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΑΡΚΕΤΑ ΦΥΚΙΑ ΣΕ ΟΛΗ ΤΗΝ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Ψαλίδι_Κω (S. Aegean)",
        "lat": 36.88622,
        "lng": 27.33062,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΛΙΓΑ ΞΕΡΑ ΦΥΚΙΑ ΜΟΝΟ ΣΕ ΈΝΑ ΣΗΜΕΙΟ ΤΗΣ ΑΚΤΗΣ)"
    },
    {
        "name": "Πευκοκεφαλή_2_Κω (S. Aegean)",
        "lat": 36.8772,
        "lng": 27.3494,
        "pollution": 0.18,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πευκοκεφαλή_1_Κω (S. Aegean)",
        "lat": 36.8742,
        "lng": 27.3517,
        "pollution": 0.11,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Φωκάς_Κω (S. Aegean)",
        "lat": 36.8589,
        "lng": 27.3542,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Βουνό_Κω (S. Aegean)",
        "lat": 36.8114,
        "lng": 27.1806,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Καρδάμαινα_Κω (S. Aegean)",
        "lat": 36.77991,
        "lng": 27.14237,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Γουρνιάτης_Κω (S. Aegean)",
        "lat": 36.75784,
        "lng": 27.11132,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άκρο_Χελώνας_Κω (S. Aegean)",
        "lat": 36.7567,
        "lng": 27.1008,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παράδεισος_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.76083,
        "lng": 27.00829,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Σκέθριο_Κεφάλου_Κω (S. Aegean)",
        "lat": 36.73497,
        "lng": 26.97198,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Στέφανος_Μεγίστης (S. Aegean)",
        "lat": 36.165,
        "lng": 29.5983,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Μανδράκι_Μεγίστης (S. Aegean)",
        "lat": 36.14752,
        "lng": 29.59891,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πλάκες_Μεγίστης (S. Aegean)",
        "lat": 36.15888,
        "lng": 29.59582,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Νήσος_Ρω_Μεγίστης (S. Aegean)",
        "lat": 36.1531,
        "lng": 29.5053,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ενυδρείου_2_Ρόδου (S. Aegean)",
        "lat": 36.456,
        "lng": 28.21906,
        "pollution": 0.03,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ενυδρείου_3_Ρόδου (S. Aegean)",
        "lat": 36.45342,
        "lng": 28.2248,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Ενυδρείου_1_Ρόδου (S. Aegean)",
        "lat": 36.44989,
        "lng": 28.21474,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρητικά_Ρόδου (S. Aegean)",
        "lat": 36.4317,
        "lng": 28.2008,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ιξιά_2_Ρόδου (S. Aegean)",
        "lat": 36.425,
        "lng": 28.1944,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Ιξιά_1_Ρόδου (S. Aegean)",
        "lat": 36.42269,
        "lng": 28.19053,
        "pollution": 0.56,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_1_Ρόδου (S. Aegean)",
        "lat": 36.4225,
        "lng": 28.1461,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρεμαστή_–_Τριάντα_2_Ρόδου (S. Aegean)",
        "lat": 36.4194,
        "lng": 28.1767,
        "pollution": 0.12,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Κρεμαστή_Ρόδου (S. Aegean)",
        "lat": 36.4186,
        "lng": 28.1167,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Βάγιες_Ρόδου (S. Aegean)",
        "lat": 36.4092,
        "lng": 28.0886,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Θεολόγος_Ρόδου (S. Aegean)",
        "lat": 36.38741,
        "lng": 28.03425,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Πολύ κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ),ΛΟΙΠΑ ΣΧΟΛΙΑ/ΠΑΡΑΤΗΡΗΣΕΙΣ (ΜΗΧΑΝΗΜΑ ΚΑΘΑΡΙΖΕΙ ΤΗΝ ΠΑΡΑΛΙΑ)"
    },
    {
        "name": "Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.2489,
        "lng": 28.1669,
        "pollution": 0.05,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_–_Κολύμπια_Ρόδου (S. Aegean)",
        "lat": 36.25659,
        "lng": 28.16776,
        "pollution": 0.13,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αφάντου_Ρόδου (S. Aegean)",
        "lat": 36.29156,
        "lng": 28.18095,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Ζέφυρος_Ρόδου (S. Aegean)",
        "lat": 36.42885,
        "lng": 28.23475,
        "pollution": 0.39,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Έριστος_Τήλου (S. Aegean)",
        "lat": 36.43273,
        "lng": 27.3501,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λιβάδια_Τήλου (S. Aegean)",
        "lat": 36.4122,
        "lng": 27.3897,
        "pollution": 0.01,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Πόνταμος_Χάλκης (S. Aegean)",
        "lat": 36.22225,
        "lng": 27.60498,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.19,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΘΟΛΑ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ,ΠΑΡΟΥΣΙΑ ΑΛΓΗΣ ΚΑΙ ΦΥΚΙΩΝ (ΦΥΚΙΑ)"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ (5-6 BF),ΘΟΛΑ (ΚΑΘΑΡΑ ΥΔΑΤΑ)"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Επισκοπή_Κύθνου (S. Aegean)",
        "lat": 37.39885,
        "lng": 24.39861,
        "pollution": 0.04,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Άγιος_Δημήτριος_Κύθνου (S. Aegean)",
        "lat": 37.31142,
        "lng": 24.37376,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Λαχανιάς_2_Ρόδου (S. Aegean)",
        "lat": 35.93974,
        "lng": 27.8687,
        "pollution": 0.06,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Κοπριά_Ρόδου (S. Aegean)",
        "lat": 36.27229,
        "lng": 27.81817,
        "pollution": 0.23,
        "extraInfo": "No waste, Surface: Ήρεμη, Weather: ΗΛΙΟΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Παραλία_Φοίνικα_Σύρου_Ερμούπολης (S. Aegean)",
        "lat": 37.39728,
        "lng": 24.88103,
        "pollution": 0.02,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΣΥΝΝΕΦΙΑ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    },
    {
        "name": "Αγία_Άννα_Μάραγκας_Νάξου_&_Μικρών_Κυκλάδων (S. Aegean)",
        "lat": 37.0608,
        "lng": 25.35639,
        "pollution": 0,
        "extraInfo": "No waste, Surface: Ελαφρά Κυματώδης, Weather: ΗΛΙΟΣ,ΑΕΡΑΣ,ΔΙΑΥΓΗ"
    }
];

export default stationData;
