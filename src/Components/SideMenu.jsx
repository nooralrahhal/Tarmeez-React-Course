import { NestedButton } from "./NestedButton";

export function SideMenu() {
  const buttons = [
    { id: 1, title: "جديدة", icon: "💫💫💫" },
    {
      id: 2,
      title: "الأكثر قراءة",
      children: (
        <>
          <img
            className="w-[100px]"
            src="https://img.freepik.com/free-photo/white-flower-petals-with-water-drops-pollen_181624-27665.jpg?semt=ais_hybrid&w=740&q=80"
          />
        </>
      ),
    },
    {
      id: 3,
      title: "مقالات مميزة",
      children: (
        <div>
          <span>🌟🌟🌟</span>
          <img
            className="w-[100px]"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTixMUT-tvYkn-4K0khhYC3lKHV_mRmBGpc0g&s"
          />
        </div>
      ),
    },
  ];

  const myButtons = buttons.map((button) => {
    return (
      <NestedButton key={button.id} title={button.title} icon={button.icon}>
        {button.children}
      </NestedButton>
    );
  });
  return (
    <div className="border-5 border-teal-800 text-center">{myButtons}</div>
  );
}
