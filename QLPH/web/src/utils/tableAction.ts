import { IFilterDto } from "./../models/IFilterDto";
import { ISorterDto } from "./sorterDto";
export interface ITableAction<T> {
    curentPage: number;
    pageSize: number;
    q?: string;
    filter?: IFilterDto[];
    sorter?: ISorterDto<T>;
}
