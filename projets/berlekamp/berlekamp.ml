Random.self_init ()

type game = int array array

let creer_game n k =
  let g = Array.make_matrix n n 0 in
  let rec allume l =
    if l > 0 then begin
      let i = Random.int n in
      let j = Random.int n in
      if (g.(i).(j) = 0) then
      begin
        g.(i).(j) <- 1;
        allume (l-1)
      end
    else
      allume (l)
    end
  in allume k;
  g

let print_game g =
  let n = Array.length g in
  for i = 0 to n-1 do
    for j = 0 to n-1 do
      match g.(i).(j) with
      |0 -> print_string "\u{25A1}" (*0 si l'ampoule est éteinte*)
      |1 -> print_string "\u{25A0}" (*1 si l'ampoule est allumée*)
      |_ -> ()
    done;
    print_newline ()
  done


let oppose g (i,j) = 
  if g.(i).(j) = 1 then
    g.(i).(j) <- 0
  else if g.(i).(j) = 0 then
    g.(i).(j) <- 1


let changement_ligne g i = 
  for j = 0 to Array.length g -1 do
    oppose g (i,j)
  done

let changement_colonne g j =
  for i = 0 to Array.length g -1 do
    oppose g (i,j)
  done




let export_mp grille dimension width filename =
  let n = Array.length grille in
  let m = Array.length grille.(0) in
  try
      let oc = open_out filename in
      Printf.fprintf oc "beginfig(1)\n";
      Printf.fprintf oc "dim := %s ; \n" dimension;
      Printf.fprintf oc "w := %s ; \n" width;
      Printf.fprintf oc "n := %d ; \n" n;
      Printf.fprintf oc "m := %d ; \n" m;
      Printf.fprintf oc "color coulg; coulg := (black + 2white)/3 ; \n";
      Printf.fprintf oc "color coulo; coulo := black ; \n";
      Printf.fprintf oc "for i = 0 upto n : \n";
      Printf.fprintf oc "draw (0, i * dim) -- (m * dim, i * dim) withcolor coulg ; \n";
      Printf.fprintf oc "endfor \n";
      Printf.fprintf oc "for j = 0 upto m : \n";
      Printf.fprintf oc "draw (j * dim, 0) -- (j * dim, n * dim) withcolor coulg ; \n";
      Printf.fprintf oc "endfor \n";
      for i = 0 to n-1 do 
          for j = 0 to m-1 do
              match grille.(i).(j) with
              |0  ->
                      begin
                          Printf.fprintf oc "fill unitsquare scaled dim shifted (%d * dim, (n - 1 - %d) * dim) withcolor coulo ; \n" j i
                      end
              | _ -> ()
          done;
      done;

      Printf.fprintf oc "endfig; \n";
      Printf.fprintf oc "end; \n";
      close_out oc
  with
  _ -> failwith "Erreur exportmp"




(*Le but sera donc de tout éteindre, donc d'avoir la matrice nulle*)


let compte_lumiere_ligne g i =
  let compteur = ref 0 in
  for j = 0 to Array.length g -1 do
    if g.(i).(j) = 1 then compteur := !compteur + 1
  done;
  !compteur

let compte_lumiere_colonne g j =
  let compteur = ref 0 in
  for i = 0 to Array.length g -1 do
    if g.(i).(j) = 1 then compteur := !compteur + 1
  done;
  !compteur

let compte_total_lumiere g =
  let compteur = ref 0 in
  for i=0 to Array.length g -1 do
    compteur := !compteur + (compte_lumiere_ligne g i)
  done;
  !compteur

let reduction_naif g =
  let n = Array.length g in
  let rec recommencer () =
    for i = 0 to (n-1) do
      if (compte_lumiere_ligne g i) > n - (compte_lumiere_ligne g i) then
        (changement_ligne g i; recommencer ())
      else if (compte_lumiere_colonne g i) > n - (compte_lumiere_colonne g i) then
        (changement_colonne g i; recommencer ())
    done
  in recommencer ();
  g
  

let banque_test k n = (*où k est le nombre de test et n la taille du jeu*)
  let res = Array.make k 0 in

  let jeu = Array.make_matrix n n 0 in

  let rec boucle i =
    if i = k-1 then
      (res,jeu)
    else
      let l = Random.int (n*n) in (*l le nombre de lumière*)
      let g = reduction_naif (creer_game n l) in
      res.(i) <- (compte_total_lumiere g);

      if compte_total_lumiere g = 9 then
        for p=0 to (n-1) do  jeu.(p) <- Array.copy (g.(p))done;

      boucle (i+1)
  in boucle 0
    
let max_tab t =
  let max = ref (t.(0)) in
  for i=1 to Array.length t -1 do
    if !max < t.(i) then
      max := t.(i)
  done;
  !max