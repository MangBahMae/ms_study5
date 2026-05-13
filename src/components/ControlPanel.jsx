function ControlPanel({ total }) {
    return (
      <div className="control-panel">
        <div className="control-basic">
          <button>아기 사자 추가</button>
          <button>마지막 삭제</button>
          <span>총 {total}명</span>
        </div>
  
        <div className="control-fetch">
          <button>랜덤 1명 추가</button>
          <button>랜덤 5명 추가</button>
          <button>전체 새로고침</button>
          <span>준비 완료</span>
          <button style={{ display: "none" }}>재시도</button>
        </div>
  
        <div className="control-view">
          <select>
            <option>전체</option>
            <option>Frontend</option>
            <option>Backend</option>
            <option>Design</option>
          </select>
          <select>
            <option>최신추가순</option>
            <option>이름순</option>
          </select>
          <input type="text" placeholder="이름 검색" />
        </div>
  
        <div style={{ display: "none" }}>
          <input type="text" placeholder="이름" />
          <input type="text" placeholder="파트" />
          <input type="text" placeholder="관심 기술" />
          <input type="text" placeholder="한 줄 소개" />
          <textarea placeholder="자기소개"></textarea>
          <input type="text" placeholder="Email" />
          <input type="text" placeholder="Phone" />
          <input type="text" placeholder="Website" />
          <input type="text" placeholder="한 마디" />
          <button>랜덤 값 채우기</button>
          <button>추가하기</button>
          <button>취소</button>
        </div>
      </div>
    )
  }
  
  export default ControlPanel