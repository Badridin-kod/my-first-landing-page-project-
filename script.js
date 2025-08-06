document.addEventListener('DOMContentLoaded', function() {
            const reviewForm = document.getElementById('reviewForm');
            const modal = document.getElementById('modal');
            const modalOk = document.getElementById('modal-ok');
            const reviewsContainer = document.getElementById('reviewsContainer');
            
            // Обработка отправки формы
            reviewForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Получаем данные из формы
                const userName = document.getElementById('userName').value;
                const userRating = document.getElementById('userRating').value;
                const userReview = document.getElementById('userReview').value;
                
                // Создаем HTML для нового отзыва
                const reviewCard = document.createElement('div');
                reviewCard.className = 'review-card';
                reviewCard.innerHTML = `
                    <div class="review-text">
                        <p>"${userReview}"</p>
                    </div>
                    <div class="review-footer">
                        <div class="review-author">
                            <span class="author-name">${userName}</span>
                            <div class="rating">
                                ${'<i class="fas fa-star"></i>'.repeat(userRating)}
                            </div>
                        </div>
                        <div class="review-date">${new Date().toLocaleDateString('ru-RU')}</div>
                    </div>
                `;
                
                // Добавляем новый отзыв в начало списка
                reviewsContainer.insertBefore(reviewCard, reviewsContainer.firstChild);
                
                // Показываем модальное окно
                modal.style.display = 'flex';
                
                // Сбрасываем форму
                this.reset();
                
                // Прокручиваем к новому отзыву
                setTimeout(() => {
                    reviewCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 500);
            });
            
            // Закрытие модального окна
            modalOk.addEventListener('click', function() {
                modal.style.display = 'none';
            });
            
            // Закрытие по клику вне модального окна
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        });