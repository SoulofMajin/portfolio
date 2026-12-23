let dim = 3



let rec puissance k n = match n with
  |0 -> 1
  |q -> k * puissance k (q-1)


let creer_points dim = 
  let n = puissance 2 dim in
  let points = Array.make_matrix n dim 0 in
  let reste = ref 0 in
  for i = 0 to n-1 do
    reste := i;
    for k = 0 to dim-1 do
      if (!reste / (puissance 2 (dim-1-k)) = 1) then
        points.(i).(k) <- 1;
        reste := !reste mod (puissance 2 (dim-1-k))
    done;
  done;
  points

let distance_hamming x y dim = (*Si Distance de hamming = 1 alors il y a une arete donc retourne vrai*)
  let distance = ref 0 in
  for i = 0 to dim-1 do
    if (x.(i) <> y.(i)) then
      incr(distance)
  done;
  (!distance = 1)


let repres_matrice dim = (*matrice d'adjacence du graphe*)
  let n = puissance 2 dim in
  let points = creer_points dim in
  let matrice = Array.make_matrix n n 0 in
  for i = 0 to n-2 do
    for j = i+1 to n-1 do
      if distance_hamming points.(i) points.(j) dim then 
        begin
        matrice.(i).(j) <- 1;
        matrice.(j).(i) <- 1
        end
    done;
  done;
  matrice


let transforme_binaire x n =
  let nb = ref 0 in
  for i = 0 to n-1 do
    if (x.(i) = 1) then
      nb := !nb + puissance 2 (n-i-1)
  done;
  !nb


(*On donne un ensemble de points, et on cherche le plus petit r*)

let est_recouvrement r points dim = (*Dis si on a un recouvrement pour un r donné*)
  let n = puissance 2 dim in
  let matrice_adj = repres_matrice dim in
  let points_visites = Array.make n 0 in
  let distance = Array.make n r in
  let reponse = ref true in
  let tableau_points = Array.make (Array.length points) 0 in
  
  for i = 0 to (Array.length points -1) do
    (
    tableau_points.(i) <- transforme_binaire points.(i) dim;
    points_visites.(tableau_points.(i)) <- 1
    )
  done;

  let rec parcours_prof point k =
    if ( (k = 0) || (r-k >= distance.(point)) ) then    
      ()
    else
      begin
      distance.(point) <- r-k;
      for i = 0 to (n-1) do
        if (matrice_adj.(point).(i) = 1) then
          (
          points_visites.(i) <- 1;
          parcours_prof i (k-1)
          )
      done
      end
  in
  for i=0 to (Array.length points -1) do
    parcours_prof (transforme_binaire points.(i) dim) r
  done;
  for i=0 to (n-1) do
    if (points_visites.(i) = 0) then
      reponse := false
  done;
  !reponse
  

let plus_petit_rayon points dim = (*retourne le plus petit rayon de recouvrement avec des points données*)
  let r = ref 0 in
  while not(est_recouvrement !r points dim) do
    incr(r)
  done;
  !r

let somme_matrix t1 t2 =  (* Somme 2 matrices dans F2 ie modulo 2*)
  let n = Array.length t1 in
  let t_somme = Array.make_matrix n n 0 in
  for i = 0 to (n-1) do
    for j = 0 to (n-1) do
      t_somme.(i).(j) <- (t1.(i).(j) + t2.(i).(j)) mod 2
    done;
  done;
  t_somme


let creer_base dim =
  (*Initialisation de la base*)
  let generateur = Array.make (2*dim-1) (Array.make_matrix dim dim 0) in
  for i = 0 to (2*dim-2) do
    generateur.(i) <- Array.make_matrix dim dim 0
  done;


  for k = 0 to (dim-1) do
    for j = 0 to (dim-1) do
      generateur.(k).(k).(j) <- 1
    done;
  done;
  for k = 0 to (dim-2) do
    for i = 0 to (dim-1) do
      generateur.(dim + k).(i).(k) <- 1
    done;
  done;
  generateur


let creer_code_mat dim = 
  let base = creer_base dim in
  let n = puissance 2 (2*dim -1) in
  let code = Array.make n (Array.make_matrix dim dim 0) in 
  let matrice_nulle = Array.make_matrix dim dim 0 in

  for i = 0 to (n -1) do
    code.(i) <- Array.make_matrix dim dim 0
  done;
  for i = 0 to (2*dim-2) do
    code.(i) <- base.(i)
  done;



  let rec ajout_matrice m i =
    if (i = n-1) then
      code
    else if (Array.mem m code) then
      ajout_matrice (somme_matrix m base.(Random.int (2*dim-1))) i
    else
      begin
      code.(i) <- m;
      ajout_matrice (somme_matrix m base.(Random.int (2*dim-1))) (i+1)
      end
  in ajout_matrice matrice_nulle (2*dim-1)







let creer_code__mat_ite dim = 
  let base = creer_base dim in
  let n = puissance 2 (2*dim -1) in
  let code = Array.make n (Array.make_matrix dim dim 0) in 

  for i = 0 to (n -1) do
    code.(i) <- Array.make_matrix dim dim 0
  done;
  for i = 0 to (2*dim-2) do
    code.(i) <- base.(i)
  done;

  let m = ref (Array.make_matrix dim dim 0) in
  let i = ref (2*dim-1) in

  while (!i < n-1) do
    if (Array.mem !m code) then 
      m := somme_matrix !m base.(Random.int (2*dim-1))
    else
      begin
        code.(!i) <- !m;
        m := somme_matrix !m base.(Random.int (2*dim-1));
        incr(i)
      end
  done;
  code


let convert_matrice_to_vecteur m =
  let n = Array.length m in
  let vecteur = Array.make (n*n) 0 in
  for i = 0 to (n-1) do
    for j = 0 to (n-1) do
      vecteur.(i*n+j) <- m.(i).(j)
    done;
  done;
  vecteur


let creer_code dim =
  let code_mat = creer_code_mat dim in
  let n = Array.length code_mat in
  let code = Array.make n (Array.make (dim*dim) 0) in 
  for i = 0 to (n -1) do
    code.(i) <- Array.make (dim*dim) 0
  done;

  for i = 0 to (n-1) do
    code.(i) <- convert_matrice_to_vecteur code_mat.(i)
  done;
  code










let taille code  n dim =
  let k = ref 0 in
  let matrice_nulle = Array.make_matrix dim dim 0 in
  for i = 0 to n-1 do
    if (code.(i) <> matrice_nulle) then
      k := !k + 1
  done;
  !k
  
let creer_code_mat_joueur_2 matrice dim = 
      let base = creer_base dim in
      let n = puissance 2 (2*dim - 1) - 1 in
      let code = Array.make n (Array.make_matrix dim dim 0) in 
    
      for i = 0 to (n -1) do
        code.(i) <- Array.make_matrix dim dim 0
      done;
      for i = 0 to (2*dim-2) do
        code.(i) <- base.(i)
      done;


      let rec ajout_matrice m i =
        if (i = n) then
          code
        else if (Array.mem m code) then
          ajout_matrice (somme_matrix m base.(Random.int (2*dim-1))) i
        else
          begin
          code.(i) <- m;
          ajout_matrice (somme_matrix m base.(Random.int (2*dim-1))) (i+1)
          end
      in ajout_matrice matrice (2*dim-1)



let minimum_joueur_2 points dim =
      let n = puissance 2 dim in
      let matrice_adj = repres_matrice dim in
      let points_visites = Array.make n 0 in
      let distance = Array.make n 0 in
      let file = Queue.create () in
      
      for i = 0 to (Array.length points -1) do
        (
        Queue.add (transforme_binaire points.(i) dim) file;
        points_visites.(transforme_binaire points.(i) dim) <- 1
        )
      done;
      
      let point = ref 0 in

      while (not(Queue.is_empty file) && not(Queue.peek file = 0)) do
        (
        point := Queue.take file;
        for i = 0 to (puissance 2 dim) -1 do
          if ((matrice_adj.(!point).(i) = 1) && (points_visites.(i) = 0)) then
            (
            Queue.add i file;
            distance.(i) <- distance.(!point) + 1;
            points_visites.(i) <- 1
            )
        done;

        )
      done;

      distance.(0)





let creer_code_joueur_2 matrice dim =
    let code_mat = creer_code_mat_joueur_2 matrice dim in

    let n = Array.length code_mat in
    let code = Array.make n (Array.make (dim*dim) 0) in 
    for i = 0 to (n -1) do
      code.(i) <- Array.make (dim*dim) 0
    done;
  
    for i = 0 to (n-1) do
      code.(i) <- convert_matrice_to_vecteur code_mat.(i)
    done;
    code
  




let _ = print_int (minimum_joueur_2 (creer_code_joueur_2 [|[|1;0;0|]; [|0;1;0|]; [|0;0;0|]|] dim) (dim*dim)) (*La dimension a donner à creer_code est la taille du côté de la matrice et dim est la taille des vecteurs*)
let _ = print_string "\n"





let _ = print_int (plus_petit_rayon (creer_code dim) (dim*dim)) (*La dimension a donner à creer_code est la taille du côté de la matrice et dim est la taille des vecteurs*)
let _ = print_string "\n"