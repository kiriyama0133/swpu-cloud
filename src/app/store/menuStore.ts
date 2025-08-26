import { create } from 'zustand'

interface MenuState {
  isMenuRotated: boolean
  isMenuExpanded: boolean
  isSelected: boolean
  toggleMenuRotation: () => void
  toggleMenuExpanded: () => void
  toggleSelected: () => void
}

export const useMenuStore = create<MenuState>((set) => ({
  isMenuRotated: false,
  isMenuExpanded: true,
  isSelected: false,
  toggleMenuRotation: () => set((state) => ({ isMenuRotated: !state.isMenuRotated })),
  toggleMenuExpanded: () => set((state) => {  
    const newExpanded = !state.isMenuExpanded;
    return {
      isMenuExpanded: newExpanded,
      isMenuRotated: !newExpanded // 收起时旋转，展开时不旋转
    };
  }),
  toggleSelected: () => set((state) => ({ isSelected: !state.isSelected })),
}))
