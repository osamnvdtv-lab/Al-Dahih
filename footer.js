<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>الدحيح المختصر - بوابة المعرفة الذكية</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
    <script src="https://unpkg.com/feather-icons"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#4F46E5',
                        secondary: '#10B981',
                        accent: '#8B5CF6'
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-gray-50 font-tajawal">
    <custom-navbar></custom-navbar>
    
    <main class="container mx-auto px-4 py-8">
        <section class="text-center mb-16">
            <h1 class="text-4xl md:text-5xl font-bold text-primary mb-6">مرحبًا بكم في الدحيح المختصر</h1>
            <p class="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                منصة عربية متكاملة لتسهيل عملية التعلم من خلال توفير ملخصات كتب قيمة، مراجعات دراسية شاملة، وقناة تيليجرام تعليمية مميزة.
            </p>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div class="bg-white rounded-xl shadow-md overflow-hidden transition-transform hover:scale-105">
                <div class="h-48 bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                    <i data-feather="book" class="text-white w-16 h-16"></i>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-3">الكتب والملخصات</h3>
                    <p class="text-gray-600 mb-4">مجموعة مختارة من أفضل الكتب والملخصات في مختلف المجالات العلمية والأدبية</p>
                    <a href="books.html" class="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition">استكشف الكتب</a>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-md overflow-hidden transition-transform hover:scale-105">
                <div class="h-48 bg-gradient-to-r from-secondary to-green-400 flex items-center justify-center">
                    <i data-feather="file-text" class="text-white w-16 h-16"></i>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-3">المراجعات الدراسية</h3>
                    <p class="text-gray-600 mb-4">مراجعات شاملة للمواد الدراسية تساعدك على فهم المنهج بسهولة</p>
                    <a href="reviews.html" class="inline-block px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary-dark transition">استكشف المراجعات</a>
                </div>
            </div>

            <div class="bg-white rounded-xl shadow-md overflow-hidden transition-transform hover:scale-105">
                <div class="h-48 bg-gradient-to-r from-accent to-purple-400 flex items-center justify-center">
                    <i data-feather="send" class="text-white w-16 h-16"></i>
                </div>
                <div class="p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-3">قناة التليجرام</h3>
                    <p class="text-gray-600 mb-4">انضم لقناتنا على تيليجرام واحصل على أحدث الملخصات والمراجعات مباشرة</p>
                    <a href="telegram.html" class="inline-block px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-dark transition">انضم الآن</a>
                </div>
            </div>
        </section>

        <section class="bg-gradient-to-r from-primary to-accent rounded-xl p-8 text-white mb-16">
            <div class="max-w-4xl mx-auto text-center">
                <h2 class="text-3xl font-bold mb-4">انضم إلى مجتمعنا التعليمي</h2>
                <p class="text-xl mb-6">احصل على أحدث الملخصات والمراجعات مباشرة على تيليجرام وانضم إلى آلاف الطلاب الذين يستفيدون من محتوانا</p>
                <a href="telegram.html" class="inline-block px-6 py-3 bg-white text-primary rounded-lg font-bold hover:bg-gray-100 transition">اشترك في القناة</a>
            </div>
        </section>
    </main>

    <custom-footer></custom-footer>
    
    <script src="components/navbar.js"></script>
    <script src="components/footer.js"></script>
    <script src="script.js"></script>
    <script>feather.replace();</script>
</body>
</html>