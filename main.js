// 제어할 HTML 요소를 아이디로 찾아 변수에 저장합니다.
const menuBtn = document.getElementById('menu-btn'); // 드롭다운을 여는 아래 화살표 버튼
const popupMenu = document.getElementById('popup-menu'); // 실제로 나타날 팝업 상자 요소

// 두 요소가 화면에 정상적으로 존재할 때만 이벤트를 등록합니다.
if(menuBtn && popupMenu) {
    // 1. 화살표 버튼 클릭 이벤트 처리
    menuBtn.addEventListener('click', function (event) {
        // 팝업 메뉴에 'show' 클래스를 넣었다 뺐다(토글) 하여 보이거나 숨깁니다.
        popupMenu.classList.toggle('show');
        // 이벤트 버블링 방지: 클릭 이벤트가 상위로 전파되어 바로 닫히는 현상 방지
        event.stopPropagation();
    });

    // 2. 화면 외부(빈 공간) 클릭 시 팝업 닫기 이벤트 처리
    document.addEventListener('click', function (event) {
        // 클릭한 타겟이 팝업 상자 내부가 아니라면 'show' 클래스 제거
        if (!popupMenu.contains(event.target)) {
            popupMenu.classList.remove('show');
        }
    });
}
