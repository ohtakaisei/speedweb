// ポートフォリオ専用JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // フィルターボタンの制御
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // アクティブボタンの切り替え
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // ポートフォリオアイテムの表示/非表示
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
    
    // モーダルの制御
    const modal = document.getElementById('modal');
    const modalClose = document.querySelector('.modal-close');
    const modalBody = document.querySelector('.modal-body');
    
    // モーダルを開く
    document.addEventListener('click', function(e) {
        if (e.target.matches('[data-modal]')) {
            e.preventDefault();
            const modalId = e.target.getAttribute('data-modal');
            openModal(modalId);
        }
    });
    
    // モーダルを閉じる
    modalClose.addEventListener('click', closeModal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // ESCキーでモーダルを閉じる
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
    
    function openModal(modalId) {
        const projectData = getProjectData(modalId);
        if (projectData) {
            modalBody.innerHTML = createModalContent(projectData);
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    function getProjectData(modalId) {
        const projects = {
            'cafe-bliss': {
                title: 'Cafe Bliss',
                category: 'カフェ',
                image: 'https://via.placeholder.com/800x400/2563eb/ffffff?text=Cafe+Bliss+Detail',
                description: '落ち着いた雰囲気のカフェ「Cafe Bliss」のWebサイトを制作しました。リラックスできる空間をWebサイトでも表現し、お客様に心地よい時間を提供できるよう心がけました。',
                features: [
                    'レスポンシブデザイン対応',
                    'メニュー表示機能',
                    'オンライン予約システム',
                    'ブログ機能',
                    'SNS連携',
                    'SEO最適化'
                ],
                technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP'],
                url: '#',
                period: '制作期間: 5日間'
            },
            'sakura-restaurant': {
                title: 'Sakura Restaurant',
                category: 'レストラン',
                image: 'https://via.placeholder.com/800x400/f59e0b/ffffff?text=Sakura+Restaurant+Detail',
                description: '和食レストラン「Sakura Restaurant」の上品な雰囲気を表現したWebサイトです。料理の美しさを際立たせるデザインと、お客様が予約しやすいユーザーインターフェースを実現しました。',
                features: [
                    '和風デザイン',
                    '料理写真ギャラリー',
                    'オンライン予約システム',
                    'メニュー表示機能',
                    'アクセス情報',
                    'お客様の声'
                ],
                technologies: ['HTML5', 'CSS3', 'JavaScript', 'WordPress'],
                url: '#',
                period: '制作期間: 6日間'
            },
            'boutique-style': {
                title: 'Boutique Style',
                category: '個人店舗',
                image: 'https://via.placeholder.com/800x400/1f2937/ffffff?text=Boutique+Style+Detail',
                description: 'ファッションブティック「Boutique Style」の洗練されたデザインのWebサイトです。商品の魅力を最大限に引き出し、オンラインショップとしても機能する実用的なサイトを制作しました。',
                features: [
                    'EC機能（ショッピングカート）',
                    '商品管理システム',
                    '決済システム連携',
                    '在庫管理',
                    '会員登録機能',
                    'お気に入り機能'
                ],
                technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
                url: '#',
                period: '制作期間: 7日間'
            },
            'beauty-salon': {
                title: 'Beauty Salon',
                category: 'サービス業',
                image: 'https://via.placeholder.com/800x400/10b981/ffffff?text=Beauty+Salon+Detail',
                description: '美容サロン「Beauty Salon」の上質なサービスを表現したWebサイトです。予約システムと組み合わせた実用的なサイトで、お客様の利便性を向上させました。',
                features: [
                    'オンライン予約システム',
                    '施術ギャラリー',
                    '料金表表示',
                    'スタイリスト紹介',
                    'お客様の声',
                    'ブログ機能'
                ],
                technologies: ['HTML5', 'CSS3', 'JavaScript', 'WordPress'],
                url: '#',
                period: '制作期間: 5日間'
            },
            'urban-coffee': {
                title: 'Urban Coffee',
                category: 'カフェ',
                image: 'https://via.placeholder.com/800x400/8b5cf6/ffffff?text=Urban+Coffee+Detail',
                description: 'モダンな都市型カフェ「Urban Coffee」のトレンドを意識した洗練されたデザインのWebサイトです。SNS連携とブログ機能でお客様とのコミュニケーションを促進します。',
                features: [
                    'モダンデザイン',
                    'SNS連携',
                    'ブログ機能',
                    'メニュー表示',
                    'イベント情報',
                    'オンライン予約'
                ],
                technologies: ['HTML5', 'CSS3', 'JavaScript', 'WordPress'],
                url: '#',
                period: '制作期間: 4日間'
            },
            'pizza-corner': {
                title: 'Pizza Corner',
                category: 'レストラン',
                image: 'https://via.placeholder.com/800x400/ef4444/ffffff?text=Pizza+Corner+Detail',
                description: 'イタリアンレストラン「Pizza Corner」の温かみのある雰囲気を表現したWebサイトです。家族向けの親しみやすいデザインで、多くのお客様に愛されるサイトを目指しました。',
                features: [
                    'ファミリー向けデザイン',
                    'メニュー表示機能',
                    'アクセス情報',
                    'お客様の声',
                    'イベント情報',
                    'オンライン予約'
                ],
                technologies: ['HTML5', 'CSS3', 'JavaScript', 'WordPress'],
                url: '#',
                period: '制作期間: 5日間'
            }
        };
        
        return projects[modalId] || null;
    }
    
    function createModalContent(project) {
        return `
            <img src="${project.image}" alt="${project.title}" class="modal-project-image">
            <div class="modal-project-category">${project.category}</div>
            <h2 class="modal-project-title">${project.title}</h2>
            <p class="modal-project-description">${project.description}</p>
            <div class="modal-project-details">
                <h4>実装機能</h4>
                <ul class="modal-project-features">
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            <div class="modal-project-details">
                <h4>使用技術</h4>
                <p>${project.technologies.join(', ')}</p>
                <p><strong>${project.period}</strong></p>
            </div>
            <div class="modal-project-links">
                <a href="${project.url}" class="btn btn-primary" target="_blank">サイトを見る</a>
                <a href="index.html#contact" class="btn btn-secondary">公式LINEで相談</a>
            </div>
        `;
    }
    
    // スクロール時のアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // ポートフォリオアイテムのアニメーション
    portfolioItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
    
    // フィルター切り替え時のアニメーション
    let animationTimeout;
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            clearTimeout(animationTimeout);
            
            // フィルター適用後にアニメーションを再実行
            animationTimeout = setTimeout(() => {
                const visibleItems = document.querySelectorAll('.portfolio-item:not(.hidden)');
                visibleItems.forEach((item, index) => {
                    item.style.animation = 'none';
                    setTimeout(() => {
                        item.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s`;
                    }, 10);
                });
            }, 100);
        });
    });
});
