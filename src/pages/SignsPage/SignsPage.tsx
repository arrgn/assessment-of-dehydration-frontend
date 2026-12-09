import "./SignsPage.css";
import { useEffect } from "react";
import { Alert } from "react-bootstrap";
import { useLocation, useSearchParams } from "react-router-dom";
import { SignTile } from "../../components/SignTile/SignTile";
import { SignsFilter } from "../../components/SignsFilter/SignsFilter";
import { parseSignFilters, signFilterParams } from "../../modules/signFilters";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  deleteSign,
  loadSigns,
  setRange,
  setSearch,
} from "../../store/signsSlice";

export function SignsPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { search, min, max, sliderMax, signs, error } = useAppSelector(
    (state) => state.signs,
  );
  const { search: routeSearch } = useLocation();
  const [params, setParams] = useSearchParams();

  useEffect(() => {
    const request = dispatch(loadSigns(parseSignFilters(routeSearch)));
    return () => request.abort();
  }, [dispatch, routeSearch, user]);

  const handleSubmit = () => {
    const range = min > 0 || max < sliderMax ? { min, max } : {};
    const filters = { search: search.trim(), ...range };
    const nextParams = signFilterParams(filters);
    if (nextParams.toString() === params.toString()) {
      void dispatch(loadSigns(filters));
    } else {
      setParams(nextParams);
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!window.confirm(`Удалить услугу «${title}»?`)) return;
    if (deleteSign.fulfilled.match(await dispatch(deleteSign(id)))) {
      void dispatch(loadSigns(parseSignFilters(routeSearch)));
    }
  };

  return (
    <div className="screen">
      <SignsFilter
        search={search}
        min={min}
        max={max}
        sliderMax={sliderMax}
        onSearchChange={(value) => dispatch(setSearch(value))}
        onRangeChange={(min, max) => dispatch(setRange({ min, max }))}
        onSubmit={handleSubmit}
      />

      {error && <Alert variant="danger">{error}</Alert>}
      <div className="cards-grid">
        {signs.map((sign) => (
          <SignTile
            key={sign.id}
            {...sign}
            onDelete={
              user && sign.isMine
                ? () => void handleDelete(sign.id, sign.title)
                : undefined
            }
          />
        ))}
        {!signs.length && !error && (
          <p className="cards-empty">Ничего не найдено</p>
        )}
      </div>
    </div>
  );
}
