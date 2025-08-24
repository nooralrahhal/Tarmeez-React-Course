import { NestedButton } from "./NestedButton";

export function SideMenu() {
  return (
    <div className="border-5 border-teal-800 text-center">
      <NestedButton title="جديدة" icon="💫💫💫" />
      <NestedButton title="الأكثر قراءة">
        <div>
          <img
            className="w-[100px]"
            src="https://img.freepik.com/free-photo/white-flower-petals-with-water-drops-pollen_181624-27665.jpg?semt=ais_hybrid&w=740&q=80"
          />
        </div>
      </NestedButton>
      <NestedButton title="مقالات مميزة">
        <div>
          <span>🌟🌟🌟</span>
          <img
            className="w-[100px]"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTixMUT-tvYkn-4K0khhYC3lKHV_mRmBGpc0g&s"
          />
        </div>
      </NestedButton>
    </div>
  );
}
