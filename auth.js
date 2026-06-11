// 웹 페이지의 HTML(DOM)이 모두 로드된 후에 내부 코드를 실행합니다.
document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. 좌측 네비게이션(사이드바) 라우팅(이동) 기능
    // ==========================================
    const navItems = document.querySelectorAll('.allE'); // 클래스가 'allE'인 요소 선택
    if(navItems.length >= 5) {
        navItems[0].onclick = () => location.href = 'mainPage.html';   // 메인화면
        navItems[1].onclick = () => location.href = 'bestseller.html'; // 베스트셀러
        navItems[2].onclick = () => location.href = 'mybooks.html';    // 내 서재
        navItems[3].onclick = () => location.href = 'genre.html';      // 장르별 탐색
        navItems[4].onclick = () => location.href = 'info.html';       // 사이트 소개
    }

    // ==========================================
    // 2. 로그인 세션 확인 및 프로필 UI 업데이트 기능
    // ==========================================
    const loggedInUser = sessionStorage.getItem('loggedInUser'); // 로그인 아이디
    const loggedInName = sessionStorage.getItem('loggedInName'); // 로그인 이름

    if (loggedInUser) {
        const myProfile = document.getElementById('myProfile');
        const popupMenu = document.getElementById('popup-menu');
        if(myProfile && popupMenu) {
            // 프로필 아이콘 변경 (이름 첫 글자)
            myProfile.innerHTML = loggedInName.charAt(0);
            myProfile.style.backgroundColor = '#458871';
            // 팝업 메뉴를 로그아웃 버튼으로 변경
            popupMenu.innerHTML = `
                <div style="padding:15px 20px; color:#458871; font-weight:bold; border-bottom:1px solid #eee; font-size:13px;">${loggedInName}님 환영합니다</div>
                <div class="logout-btn" onclick="logout()" style="color:#e74c3c; cursor:pointer; padding:15px 20px; font-weight:bold;">로그아웃</div>
            `;
        }
    }
});

// ==========================================
// 3. 로그아웃 기능 함수
// ==========================================
function logout() {
    sessionStorage.removeItem('loggedInUser'); // 세션 삭제
    sessionStorage.removeItem('loggedInName'); // 세션 삭제
    alert("로그아웃 되었습니다.");
    location.reload(); // 화면 새로고침
}
