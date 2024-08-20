'use client';
import { SortByIcon } from '@/components/common/Icons';

interface IProfileFiltersProps {
  data: any[];
  setData: React.Dispatch<React.SetStateAction<any[]>>;
}

const ProfileFilters = ({ data, setData }: IProfileFiltersProps) => {
  // Sorting Handle..
  // region Sorting Handle..
  const handleSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = event.target.value;
    const placeholderData = [...data];
    if (selectedValue === 'latest') {
      placeholderData.sort((a, b) => b.created_at - a.created_at);
    } else if (selectedValue === 'popular') {
      placeholderData.sort((a, b) => b.like_count - a.like_count);
    }
    setData(placeholderData);
  };

  return (
    <div className="font-poppins flex items-center space-x-2 text-base text-gray-500">
      <span>
        <SortByIcon />
      </span>
      <span>Sort By</span>
      <select
        className="rounded-lg border border-gray-300 p-2"
        onChange={handleSelect}
      >
        <option value="latest">Latest</option>
        <option value="popular">Popular</option>
      </select>
    </div>
  );
};

export default ProfileFilters;
